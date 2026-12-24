
import {
    readdir,
    mkdir,
    rm,
    readFile,
    writeFile
} from "node:fs/promises";

import { join, resolve, basename } from "node:path";
import { spawn } from "node:child_process";

import { optimize } from "svgo";
import { generateFonts } from "fantasticon";

// ----------------------------------
// Configuration
// ----------------------------------

const ROOT = process.cwd();

const ICONS_DIR = resolve(ROOT, "icons");
const TEMP_DIR = resolve(ROOT, ".tmp/icons");
const DIST_DIR = resolve(ROOT, "dist");

const FONT_NAME = "iranian-general-icons";
const FONT_FAMILY = "IranianGeneralIcons";

// Stable Unicode codepoints
const CODEPOINTS = {
    "bale": 0xe001,
    "bale-bold": 0xe002,

    "eitaa": 0xe003,
    "eitaa-bold": 0xe004,

    "igap": 0xe005,
    "igap-bold": 0xe006,

    "rubika": 0xe007,
    "rubika-bold": 0xe008,

    "sorush-plus": 0xe009,
    "sorush-plus-bold": 0xe00a
};

// ----------------------------------
// Helpers
// ----------------------------------

function run(command, args) {
    return new Promise((resolve, reject) => {
        const child = spawn(command, args, {
            stdio: "inherit"
        });

        child.on("error", reject);

        child.on("close", code => {
            if (code === 0) resolve();
            else reject(
                new Error(`${command} exited with code ${code}`)
            );
        });
    });
}

// ----------------------------------
// Main Build
// ----------------------------------

async function build() {
    console.log("\n🚀 Building Iranian General Icons...\n");

    await rm(TEMP_DIR, {
        recursive: true,
        force: true
    });

    await mkdir(TEMP_DIR, { recursive: true });
    await mkdir(DIST_DIR, { recursive: true });

    // 1. Read SVG files
    const files = (await readdir(ICONS_DIR))
        .filter(file => file.toLowerCase().endsWith(".svg"))
        .sort();

    if (!files.length) {
        throw new Error("No SVG files found!");
    }

    // Check codepoint assignments
    for (const file of files) {
        const name = basename(file, ".svg");

        if (!(name in CODEPOINTS)) {
            throw new Error(
                `Missing Unicode codepoint for: ${name}`
            );
        }
    }

    console.log(`📦 Found ${files.length} SVG files`);

    // 2. Inkscape + SVGO
    for (const file of files) {
        const input = join(ICONS_DIR, file);
        const output = join(TEMP_DIR, file);

        console.log(`⚙️ Processing ${file}`);

        // Convert strokes to filled paths
        await run(
            process.env.INKSCAPE || "inkscape",
            [
                input,
                "--actions=select-all:all;object-stroke-to-path",
                "--export-plain-svg",
                `--export-filename=${output}`
            ]
        );

        // Optimize SVG
        const svg = await readFile(output, "utf8");

        const result = optimize(svg, {
            path: output,
            multipass: true,
            plugins: [
                {
                    name: "preset-default",
                    params: {
                        overrides: {
                            removeViewBox: false
                        }
                    }
                }
            ]
        });

        await writeFile(output, result.data);
    }

    // 3. Generate icon fonts
    console.log("\n🔤 Generating fonts...\n");

    await generateFonts({
        inputDir: TEMP_DIR,
        outputDir: DIST_DIR,

        name: FONT_NAME,

        fontTypes: [
            "woff2",
            "woff",
            "ttf"
        ],

        assetTypes: [
            "json"
        ],

        codepoints: CODEPOINTS,

        fontHeight: 1000,
        normalize: false,

        prefix: "igi",
        tag: "i",

        fontsUrl: "./"
    });

    // 4. Generate custom CSS
    const iconClasses = Object.entries(CODEPOINTS)
        .map(([name, codepoint]) => {
            return `.igi-${name}::before {
  content: "\\${codepoint.toString(16)}";
}`;
        })
        .join("\n\n");

    const css = `
@font-face {
  font-family: "${FONT_FAMILY}";
  src: url("./${FONT_NAME}.woff2") format("woff2"),
       url("./${FONT_NAME}.woff") format("woff"),
       url("./${FONT_NAME}.ttf") format("truetype");

  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

[class^="igi-"]::before,
[class*=" igi-"]::before {
  font-family: "${FONT_FAMILY}" !important;
  font-style: normal;
  font-weight: normal;
  display: inline-block;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

${iconClasses}
`.trim();

    await writeFile(
        join(DIST_DIR, `${FONT_NAME}.css`),
        css
    );

    console.log("\n✅ Build completed successfully!");
    console.log(`📁 Output: ${DIST_DIR}\n`);
}

build().catch(error => {
    console.error("\n❌ Build failed:", error.message);
    process.exit(1);
});
