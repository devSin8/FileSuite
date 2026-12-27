# FileSuite

**All-in-one, privacy-first file toolkit** — analyze, merge, extract, and convert PDFs, images, text, and everyday files with a clean, fast, no-sign-up interface.

**Live Demo:** [filesuite-ten.vercel.app](https://filesuite-ten.vercel.app/)

---

## Live Tools

| Tool | Description | Stack | Link |
| --- | --- | --- | --- |
| **PDF Analyzer** | Inspect fonts, effective image DPI, file size breakdown, metadata, comments, attachments, scripts, earlier versions, and readability. Exports HTML, JSON, CSV, and TXT reports. | HTML / CSS / JS, PDF.js, pdf-lib *(100% client-side)*
| **Merge PDF** | Combine multiple PDFs in custom drag-and-drop order with per-file page-range selection (`1-3, 5`, `odd`, `even`, `last`) and optional blank divider pages. | Go, `pdfcpu`, embedded HTML/CSS/JS |

---

## Roadmap

Upcoming tools featured in the directory:

- **PDF:** Split & Extract Pages, Compress PDF, PDF OCR, Unlock / Protect PDF
- **Image:** Image Converter, Image Compressor, Resize & Crop, Images to PDF
- **Text:** Extract Text from PDF, Word & Readability Counter, Text Diff Checker, Case & Format Converter
- **Converters:** PDF to Word / TXT, JSON / CSV Formatter, Markdown to HTML, Base64 Encoder / Decoder

---

## Project Structure

```text
FileSuite/
├── index.html   # Main hub page & tools directory
├── style.css    # Design tokens, dark/light themes, layout & responsive styles
├── script.js    # Theme toggle, dropdowns, mobile menu, search/filter & toasts
└── README.md
```

---

## Run Locally

No installation or build step is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/devSin8/<repo-name>.git
   cd <repo-name>
   ```
2. Open `index.html` directly in your browser, or serve it locally:
   ```bash
   npx serve .
   ```

---

## Deployment

Deploy as a static site on **Vercel**:

- **Framework Preset:** Other
- **Build Command:** *(none)*
- **Output Directory:** `.`

---

## License

Made by [devSin8](https://github.com/devSin8).
