# QR code generator

Create a QR code from text or a URL, preview it as you edit, and download it as SVG, PNG, JPEG, or WebP. Generation and export run in your browser. [Open the generator](https://jesperasv.github.io/qr-code-work/).

## Using the generator

Enter the text you want to encode in **Data for QR**. The app preserves spaces and punctuation. Choose a preset to apply its colors, padding, and center logo. Switching presets keeps your text, export size, and file type.

| Preset | Foreground | Background | Default padding | Center logo |
| --- | --- | --- | --- | --- |
| Original (default) | `#000000` | `#FFFFFF` | Off | GitHub mark |
| e-drop | `#1E6372` | `#FFFFFF` | On | e-drop logo |
| Nowaste | `#91B11B` | `#FFFFFF` | On | Nowaste logo |

You can adjust either color and toggle the four-module padding. Inverting colors swaps the colors of the GitHub mark and its backing circle. For a brand logo, it changes the circle and preserves the artwork.

Select **Remove center logo** to show the QR pattern across the entire code in the preview and downloads. This choice carries over when you switch presets. Clear the checkbox to restore the current preset’s logo.

Choose a square size from 100 to 10,000 pixels and select **Save QR code**. The default is a 1,200-pixel PNG. SVG exports embed the brand logo so the file can be used on its own.

**Scanning the Nowaste preset.** The default green has limited contrast on white. A 900-pixel sample decoded with ZXing's global histogram method. The same sample failed with jsQR and ZXing's adaptive method. Check a sample with the intended scanner before printing, or choose a darker foreground.

## Local development

The app uses HTML, CSS, and native JavaScript modules. Its only runtime dependency is `qrcode-svg`. Vite provides the development server and bundles the static site.

Use Node.js 22.13 or later in the 22.x line, Node.js 24 or newer, or Node.js 20.19 or later in the 20.x line. Run the commands from the repository root.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the versions in the lockfile. |
| `npm run serve` | Start the development server and open the local URL it prints. |
| `npm run lint` | Check the JavaScript with ESLint. |
| `npm run build` | Create the deployable site in `dist/`. |

## Source layout

| File | Responsibility |
| --- | --- |
| `index.html` and `src/styles.css` | Native form controls, preview, and responsive layout. |
| `src/main.js` | Apply presets, update the preview, and handle form submission. |
| `src/presets.js` | Define preset labels, colors, padding, error correction, and logo assets. |
| `src/qr-code.js` | Generate the QR matrix and compose the logo into the preview SVG. |
| `src/download.js` | Size and serialize the SVG, rasterize it when needed, and start the download. |

## GitHub Pages

The Pages workflow lints and builds each push to `main` and deploys `dist/`. Select **GitHub Actions** as the source in **Settings → Pages**. Vite uses relative asset paths so the build works under `/qr-code-work/`.

Adapted from [luridev/qr-github-generator](https://github.com/luridev/qr-github-generator).
