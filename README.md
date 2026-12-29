# iranian-general-icons

Icon font for Iranian brands and digital services.

## Install

```sh
pnpm i iranian-general-icons
```

npm link: https://www.npmjs.com/package/iranian-general-icons
## Usage

```html
<link rel="stylesheet" href="./node_modules/iranian-general-icons/dist/iranian-general-icons.css">
<i class="igi-bale" aria-hidden="true"></i>
<i class="igi-bale-bold" aria-hidden="true"></i>
```

## Icons

| Icon | Name | Classes | version |
| --- | --- | --- |---------|
| Bale | `bale` | igi-bale, igi-bale-bold | v1      |
| Eitaa | `eitaa` | igi-eitaa, igi-eitaa-bold | v1      |
| iGap | `igap` | igi-igap, igi-igap-bold | v1      |
| Rubika | `rubika` | igi-rubika, igi-rubika-bold | v1      |
| Soroush Plus | `sorush-plus` | igi-sorush-plus, igi-sorush-plus-bold | v1      |
| Aparat | `aparat` | igi-aparat, igi-aparat-bold | v2      |
| Bazaar | `bazzar` | igi-bazzar, igi-bazzar-bold | v2      |
| Digikala | `digikala` | igi-digikala, igi-digikala-bold | v2      |
| Divar | `divar` | igi-divar, igi-divar-bold | v2      |
| Neshan | `neshan` | igi-neshan, igi-neshan-bold | v2      |
| Bank Maskan | `bank-maskan` | igi-bank-maskan, igi-bank-maskan-bold | v2      |
| Bank Melat | `bank-melat` | igi-bank-melat, igi-bank-melat-bold | v2      |
| Bank Parsian | `bank-parsian` | igi-bank-parsian, igi-bank-parsian-bold | v2      |
| Bank Refah | `bank-refah` | igi-bank-refah, igi-bank-refah-bold | v2      |
| Bank Saderat | `bank-saderat` | igi-bank-saderat, igi-bank-saderat-bold | v2      |
| Bank Saman | `bank-saman` | igi-bank-saman, igi-bank-saman-bold | v2      |
| Bank Shahr | `bank-shahr` | igi-bank-shahr, igi-bank-shahr-bold | v2      |
| Bank Tejarat | `bank-tejarat` | igi-bank-tejarat, igi-bank-tejarat-bold | v2      |
| Esteghlal | `fc-esteghlal` | igi-fc-esteghlal, igi-fc-esteghlal-bold | v2      |
| Persepolis | `fc-perspolise` | igi-fc-perspolise, igi-fc-perspolise-bold | v2      |
| Sepahan | `fc-sepahan` | igi-fc-sepahan, igi-fc-sepahan-bold | v2      |
| Tractor | `fc-tractor` | igi-fc-tractor, igi-fc-tractor-bold | v2      |
| Iran Khodro | `irankhodro` | igi-irankhodro, igi-irankhodro-bold | v2      |
| Saipa | `saipa` | igi-saipa, igi-saipa-bold | v2      |
| Snapp | `snapp` | igi-snapp, igi-snapp-bold | v2      |
| Tapsi | `tapsi` | igi-tapsi, igi-tapsi-bold | v2      |
| Telewebion | `telewebion` | igi-telewebion, igi-telewebion-bold | v2      |
| Islamic Azad University | `university-azad` | igi-university-azad, igi-university-azad-bold | v2      |
| Up | `up` | igi-up, igi-up-bold | v2      |
| Avandora | `avandora` | igi-avandora, igi-avandora-bold | v2.1    |
| Police-e-Man | `police-e-man` | igi-police-e-man, igi-police-e-man-bold |v2.1    |
| Shad | `shad` | igi-shad, igi-shad-bold |v2.1    |
| Virasty | `virasty` | igi-virasty, igi-virasty-bold |v2.1    |

## Build

Requirements: Node.js 20+, npm, and Inkscape CLI (needed only for SVGs that contain strokes).

```sh
npm install
npm run build
```

Source SVGs live in `icons/`. The source of truth for icon metadata is `metadata/icons.jsonc`; `metadata/icons.schema.json` validates it. The build generates WOFF2, WOFF, TTF, CSS, and machine-readable `icons.json` in `dist/`.

Original SVGs are never modified. Build-time stroke conversion is performed on temporary copies only.

## Search example

`examples/index.html` shows a search box for the icon font. It matches English and Persian names, such as `bale` and `بله`, or `digikala` and `دیجی‌کالا`. Serve the project folder over HTTP to run it:

```sh
npx serve .
```

Then open `/examples/`.

## Attribution

Metadata and build scaffolding generated with assistance from OpenAI.

## Trademark notice

Brand names and logos belong to their respective owners. Inclusion does not imply affiliation, endorsement, or permission to use a brand's marks. The project's MIT license does not grant trademark or third-party logo rights.

---

## فارسی

فونت آیکون برای برندها و سرویس‌های دیجیتال ایرانی.

### نصب

```sh
npm install iranian-general-icons
```

### استفاده

```html
<link rel="stylesheet" href="./node_modules/iranian-general-icons/dist/iranian-general-icons.css">
<i class="igi-bale" aria-hidden="true"></i>
<i class="igi-bale-bold" aria-hidden="true"></i>
```

### ساخت

پیش‌نیازها: Node.js نسخه ۲۰ یا بالاتر، npm، و ابزار خط فرمان Inkscape (فقط برای SVGهایی که خط دارند لازم است).

```sh
npm install
npm run build
```

فایل‌های SVG اصلی در `icons/` قرار دارند. منبع اصلی اطلاعات آیکون‌ها فایل `metadata/icons.jsonc` است و `metadata/icons.schema.json` آن را بررسی می‌کند. هنگام ساخت، فایل‌های WOFF2، WOFF، TTF، CSS و فایل خوانا برای ماشین `icons.json` در پوشه `dist/` ساخته می‌شوند.

فایل‌های SVG اصلی هرگز تغییر نمی‌کنند. تبدیل خط‌ها به مسیر فقط روی کپی‌های موقت هنگام ساخت انجام می‌شود.

### نمونه جستجو

فایل `examples/index.html` یک کادر جستجو برای فونت آیکون نشان می‌دهد. این جستجو نام‌های انگلیسی و فارسی را پیدا می‌کند؛ مثل `bale` و `بله` یا `digikala` و `دیجی‌کالا`. برای اجرا، پوشه پروژه را روی HTTP سرو کنید:

```sh
npx serve .
```

سپس `/examples/` را باز کنید.

### اعتبار

اطلاعات آیکون‌ها و پایه ساخت با کمک OpenAI تهیه شده است.

### نکته درباره علامت تجاری

نام‌ها و لوگوهای برندها متعلق به صاحبان آن‌هاست. وجود آن‌ها در این پروژه به معنی وابستگی، تأیید یا اجازه استفاده از علامت‌های برند نیست. مجوز MIT این پروژه هیچ حقی برای علامت‌های تجاری یا لوگوهای دیگران نمی‌دهد.
