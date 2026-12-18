# Etsy Digital Wall Art 300 DPI Pixel Dimensions Chart (US + EU ISO A1–A5 + Frame TV 4K) & Sharp <19.2MB Script

[![Try Free Browser DPI Checker](https://img.shields.io/badge/Free_1s_DPI_Check-WallArtDrop-1e4d3b)](https://wallartdrop.com/?utm_source=github&utm_medium=repo&utm_campaign=etsy_300dpi_guide) [![Live 6-Language Buyer Demo](https://img.shields.io/badge/Live_iPhone_Buyer_Demo-6_Languages-0d7a5f)](https://wallartdrop.com/d/demo-botanical-set?utm_source=github&utm_medium=repo&utm_campaign=etsy_300dpi_guide)

> 💡 **Selling Etsy Duo (112 MB) or Triptych (147 MB) Wall Art Sets?** Stop sending Google Drive ZIP links that trigger *"can't scan for viruses"* alerts and iPhone unzip complaints. Test the live 6-language zero-unzip buyer portal (`EN/DE/FR/ES/IT/NL`) without signing up, and grab **50% OFF** with launch code `WALLART50` (through Dec 31, 2026).

Complete 2026 technical reference for Etsy digital wall art sellers, designers, and developers automating printable wall art exports:
- Exact **300 DPI sRGB pixel dimensions** for all 6 standard print ratios (`2:3`, `3:4`, `4:5`, `11:14`, `ISO A1–A5`, `1:1`) + **Samsung Frame TV 4K** (`3840×2160`).
- Free Node.js + `sharp (libvips)` script that fixes **Canva's 96 DPI metadata bug** and binary-searches JPEG quality to stay cleanly under **Etsy's 20 MB per-file upload limit**.
- Zero-unzip mobile buyer delivery architecture (no more Google Drive ZIP complaints on iPhone, and no `$39–$159/mo + $1/GB` hosting bills).

> **Want a zero-code browser tool instead of running scripts locally?**  
> - **Instant 1-second browser DPI preflight (no login):** [wallartdrop.com/tools/etsy-20mb-limit-delivery](https://wallartdrop.com/tools/etsy-20mb-limit-delivery?utm_source=github&utm_medium=repo&utm_campaign=etsy_300dpi_guide)  
> - **Live 6-language zero-unzip iPhone buyer demo (`EN/DE/FR/ES/IT/NL`):** [wallartdrop.com/d/demo-botanical-set](https://wallartdrop.com/d/demo-botanical-set?utm_source=github&utm_medium=repo&utm_campaign=etsy_300dpi_guide)  
> *(Disclosure: Maintained by the maker of WallArtDrop. Early adopters get 50% OFF first order with code `WALLART50`.)*

---

## 1. Exact 2026 Etsy Printable Wall Art 300 DPI Pixel Chart

| Ratio Family | Max Print Size | 300 DPI Exact Pixels | Supported Buyer Frames |
| :--- | :--- | :--- | :--- |
| **2:3 Ratio** | `24 × 36 in` | `7200 × 10800 px` | `4×6"`, `6×9"`, `8×12"`, `10×15"`, `12×18"`, `16×24"`, `20×30"`, `24×36"` |
| **3:4 Ratio** | `18 × 24 in` | `5400 × 7200 px` | `6×8"`, `9×12"`, `12×16"`, `15×20"`, `18×24"` |
| **4:5 Ratio** | `16 × 20 in` | `4800 × 6000 px` | `4×5"`, `8×10"`, `12×15"`, `16×20"`, `40×50 cm` |
| **11:14 Ratio** | `11 × 14 in` | `3300 × 4200 px` | `11×14"` |
| **ISO A-Series (EU/UK)** | `A1 (594 × 841 mm)` | `7016 × 9933 px` | `A5`, `A4`, `A3`, `A2`, `A1`, `50×70 cm` |
| **1:1 Square** | `20 × 20 in` | `6000 × 6000 px` | `8×8"`, `10×10"`, `12×12"`, `16×16"`, `20×20"` |
| **Samsung Frame TV 4K** | `16:9 4K UHD` | `3840 × 2160 px` | Samsung The Frame 32"–85" |

Machine-readable JSON included: [`etsy-wall-art-ratios-2026.json`](./etsy-wall-art-ratios-2026.json).

---

## 2. Etsy Filename & DPI Gotchas

1. **70-character filename cap:** Etsy rejects or corrupts files with >70 chars or non-ASCII diacritics (`é`, `ß`, `ø`). Fold diacritics and keep filenames `≤ 68` ASCII chars.
2. **Canva 96 DPI bug:** Canva exports often carry `96 DPI` EXIF density tags, triggering "Low Resolution" warnings at Walgreens/CVS kiosks even when pixel dimensions are huge. Always explicitly stamp `300 DPI` + `sRGB` profile.

---

## 3. Free Node.js + `sharp` Export Script (`export-etsy-300dpi.mjs`)

```bash
npm install sharp
node export-etsy-300dpi.mjs ./master-artwork.png ./output
```

See [`export-etsy-300dpi.mjs`](./export-etsy-300dpi.mjs) for the full binary-search `<19.2 MB` progressive JPEG + `mozjpeg` fallback implementation.

---

## Related Free Browser Guides & Calculators

- [Etsy 20 MB Digital Download Limit Fix](https://wallartdrop.com/tools/etsy-20mb-limit-delivery?utm_source=github&utm_medium=repo&utm_campaign=etsy_300dpi_guide)
- [Batch Resize Etsy Wall Art to 300 DPI](https://wallartdrop.com/tools/batch-resize-etsy-wall-art-300dpi?utm_source=github&utm_medium=repo&utm_campaign=etsy_300dpi_guide)
- [SendOwl Alternative for Etsy Sellers (Zero Per-GB Fees)](https://wallartdrop.com/tools/sendowl-alternative-etsy?utm_source=github&utm_medium=repo&utm_campaign=etsy_300dpi_guide)
- [Samsung Frame TV 4K Art Resizer](https://wallartdrop.com/tools/samsung-frame-tv-art-resizer?utm_source=github&utm_medium=repo&utm_campaign=etsy_300dpi_guide)
- [EU & UK ISO A1–A5 + Square Print Ratios Guide](https://wallartdrop.com/tools/square-and-iso-a1-a5-etsy-print-ratios?utm_source=github&utm_medium=repo&utm_campaign=etsy_300dpi_guide)

*Independent open reference — not affiliated with Etsy, Canva, Samsung, or SendOwl.*

## License
MIT

---

## Multilingual Guides & Live Mobile Delivery Demos (EN · DE · FR · ES · IT · NL)

- **English Step-by-Step Guides (DEV.to)**:
  - [How to Deliver Etsy Duo & Triptych Wall Art Bundles Over 20MB in 2026 Without Google Drive Virus Warnings or SendOwl Overage Fees](https://dev.to/broxiang/how-to-deliver-etsy-duo-triptych-wall-art-bundles-over-20mb-in-2026-without-google-drive-virus-4e0m)
  - [How Etsy Digital Wall Art Sellers Beat the 20MB Limit, Fix Canva 96 DPI Exports & Stop iPhone ZIP Refund Messages](https://dev.to/broxiang/how-etsy-digital-wall-art-sellers-beat-the-20mb-limit-fix-canva-96-dpi-exports-stop-iphone-zip-37h4)
- **Español (DIN A1–A5 a 300 DPI)**: [Cómo superar el límite de 20 MB en Etsy para láminas digitales 300 DPI sin ZIP](https://dev.to/broxiang/como-superar-el-limite-de-20-mb-en-etsy-para-laminas-digitales-300-dpi-din-a1-a5-sin-enviar-zips-464n)
- **Interactive Zero-Unzip iPhone Buyer Portal Demos (Zero Login)**:
  - [English (US Frames)](https://wallartdrop.com/d/demo-botanical-set?lang=en&utm_source=github&utm_medium=readme&utm_campaign=eu_multilingual) · [Deutsch (DIN A1–A5 + dm/CEWE)](https://wallartdrop.com/d/demo-botanical-set?lang=de&utm_source=github&utm_medium=readme&utm_campaign=eu_multilingual) · [Français (A1–A5)](https://wallartdrop.com/d/demo-botanical-set?lang=fr&utm_source=github&utm_medium=readme&utm_campaign=eu_multilingual) · [Español (DIN A1–A5)](https://wallartdrop.com/d/demo-botanical-set?lang=es&utm_source=github&utm_medium=readme&utm_campaign=eu_multilingual)
- **YouTube Walkthroughs & Quick Fix Shorts**:
  - [79s Tutorial (16:9): How to Deliver Etsy Duo & Triptych Wall Art Over 20MB (No Google Drive Virus Warning 2026)](https://youtu.be/_er30KbweqI)
  - [66s Tutorial: Beat Etsy's 20MB File Limit for Printable Wall Art (300 DPI + iPhone Delivery)](https://youtu.be/BVrxh9aVnlw)
  - [Short: Why Print Shops Flag Canva Wall Art As Low Resolution (96 DPI Trap)](https://youtube.com/shorts/8tai7mu8n8c)
  - [Short: Stop Paying $39-$159/mo + $1/GB For Etsy Wall Art Delivery](https://youtube.com/shorts/wg_-w18KsPI)
