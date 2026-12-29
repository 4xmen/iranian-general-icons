import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, mkdir, readFile, rm, writeFile, copyFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, printParseErrorCode } from 'jsonc-parser';
import Ajv from 'ajv';
import { optimize } from 'svgo';
import { generateFonts } from 'fantasticon';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const iconsDir = path.join(root, 'icons');
const metadataPath = path.join(root, 'metadata', 'icons.jsonc');
const schemaPath = path.join(root, 'metadata', 'icons.schema.json');
const distDir = path.join(root, 'dist');

function fail(message) {
  console.error(`\nBuild error: ${message}`);
  process.exit(1);
}

// An alias may contain multiple class tokens, e.g. 'fa-brands fa-bale'.
// Emit a compound selector so the familiar HTML class API keeps working.
function aliasSelector(alias) {
  const tokens = alias.trim().split(/\s+/);
  return `${tokens.map((token) => `.${token}`).join('')}::before`;
}

function parseJsonc(source, file) {
  const errors = [];
  const value = parse(source, errors, { allowTrailingComma: false, disallowComments: false });
  if (errors.length) {
    const details = errors.map((e) => `${printParseErrorCode(e.error)} at offset ${e.offset}`).join('\n');
    fail(`Invalid JSONC in ${path.relative(root, file)}:\n${details}`);
  }
  return value;
}

const metadata = parseJsonc(await readFile(metadataPath, 'utf8'), metadataPath);
const schema = JSON.parse(await readFile(schemaPath, 'utf8'));
const ajv = new Ajv({ allErrors: true, strict: false });
const valid = ajv.validate(schema, metadata);
if (!valid) fail(`Metadata does not match schema:\n${ajv.errorsText(ajv.errors, { separator: '\n' })}`);

const glyphs = [];
const seenCodepoints = new Set();
const seenSources = new Set();
const seenClasses = new Set();
for (const [iconName, icon] of Object.entries(metadata.icons)) {
  for (const [variantName, variant] of Object.entries(icon.variants)) {
    const source = variant.source;
    if (path.basename(source) !== source) fail(`Source must be a filename inside icons/: ${source}`);
    if (seenSources.has(source)) fail(`SVG source is referenced more than once: ${source}`);
    seenSources.add(source);
    const sourcePath = path.join(iconsDir, source);
    if (!existsSync(sourcePath)) fail(`Missing SVG source: icons/${source}`);

    const codepoint = Number.parseInt(variant.codepoint, 16);
    if (codepoint < 0xe000 || codepoint > 0xf8ff) fail(`Codepoint for ${iconName}/${variantName} is outside the BMP Private Use Area: ${variant.codepoint}`);
    if (seenCodepoints.has(codepoint)) fail(`Duplicate codepoint U+${codepoint.toString(16).toUpperCase()}`);
    seenCodepoints.add(codepoint);

    const glyphName = variantName === 'regular' ? iconName : `${iconName}-${variantName}`;
    const aliases = Object.values(variant.aliases ?? {}).flat();
    for (const className of aliases) {
      if (seenClasses.has(className)) fail(`Duplicate CSS alias: ${className}`);
      seenClasses.add(className);
    }
    glyphs.push({ iconName, variantName, glyphName, source, codepoint, aliases, icon });
  }
}

const tempDir = await mkdtemp(path.join(tmpdir(), 'igi-build-'));
const preparedDir = path.join(tempDir, 'icons');
await mkdir(preparedDir, { recursive: true });

try {
  for (const glyph of glyphs) {
    const sourcePath = path.join(iconsDir, glyph.source);
    const rawSvg = await readFile(sourcePath, 'utf8');
    const preparedPath = path.join(preparedDir, `${glyph.glyphName}.svg`);
    let svgForOptimization = rawSvg;

    // Convert strokes only in the temporary build copy; originals remain untouched.
    if (/\bstroke\s*=\s*["'](?!none)[^"']+["']|\bstroke\s*:\s*(?!none(?:[;\s]|$))[^;"']+/i.test(rawSvg)) {
      try {
        execFileSync('inkscape', [
          sourcePath,
          '--actions=select-all:all;object-stroke-to-path',
          '--export-plain-svg',
          `--export-filename=${preparedPath}`
        ], { stdio: 'pipe' });
        svgForOptimization = await readFile(preparedPath, 'utf8');
      } catch (error) {
        fail(`Stroke conversion failed for ${glyph.source}. Install Inkscape and ensure its CLI is available. ${error.message}`);
      }
    }

    const optimized = optimize(svgForOptimization, {
      path: preparedPath,
      multipass: true,
      plugins: [
        { name: 'preset-default', params: { overrides: { removeViewBox: false, convertTransform: false } } },
        'removeDimensions'
      ]
    });
    if (optimized.error) fail(`SVGO failed for ${glyph.source}: ${optimized.error}`);
    await writeFile(preparedPath, optimized.data, 'utf8');
  }

  await rm(distDir, { recursive: true, force: true });
  await mkdir(distDir, { recursive: true });
  const codepoints = Object.fromEntries(glyphs.map((g) => [g.glyphName, g.codepoint]));

  await generateFonts({
    inputDir: preparedDir,
    outputDir: distDir,
    name: metadata.font.fileName,
    fontTypes: ['woff2', 'woff', 'ttf'],
    assetTypes: [],
    codepoints,
    fontHeight: 1200,
    normalize: false,
    round: 10e12,
    descent: 180
  });

  const css = [
    `@font-face {`,
    `  font-family: '${metadata.font.family}';`,
    `  src: url('./${metadata.font.fileName}.woff2') format('woff2'),`,
    `       url('./${metadata.font.fileName}.woff') format('woff');`,
    `  font-weight: normal;`,
    `  font-style: normal;`,
    `  font-display: block;`,
    `}`,
    ``
  ];

  for (const glyph of glyphs) {
    const content = `\\${glyph.codepoint.toString(16)}`;
    for (const className of glyph.aliases) {
      css.push(`${aliasSelector(className)} { font-family: '${metadata.font.family}' !important; font-style: normal; font-weight: normal; speak: never; font-variant: normal; text-transform: none; line-height: 1; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; content: '${content}'; }`);
    }
  }
  await writeFile(path.join(distDir, `${metadata.font.fileName}.css`), `${css.join('\n')}\n`, 'utf8');

  const { $schema: _schemaReference, ...publishableMetadata } = metadata;
  const outputMetadata = {
    ...publishableMetadata,
    icons: Object.fromEntries(Object.entries(metadata.icons).map(([name, icon]) => [
      name,
      {
        ...icon,
        variants: Object.fromEntries(Object.entries(icon.variants).map(([variantName, variant]) => [
          variantName,
          { ...variant, codepoint: `U+${variant.codepoint.toUpperCase()}` }
        ]))
      }
    ]))
  };
  await writeFile(path.join(distDir, 'icons.json'), `${JSON.stringify(outputMetadata, null, 2)}\n`, 'utf8');
  await copyFile(path.join(root, 'LICENSE'), path.join(distDir, 'LICENSE')).catch(() => {});
  console.log(`Built ${glyphs.length} glyphs into dist/`);
} finally {
  await rm(tempDir, { recursive: true, force: true });
}
