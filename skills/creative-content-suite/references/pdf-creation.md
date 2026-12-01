# PDF Creation & Processing — Reports, Papers, Documents

Reference for the document-production mode. Summarized from the `kimi-pdf` plugin skill; when that plugin is installed in the session, prefer its route files (`routes/html.md`, `routes/reportlab.md`, `routes/latex.md`, `routes/process.md`) and its `scripts/pdf.py inspect` QA tooling.

## Route selection

| Route | Trigger | Tooling |
|-------|---------|---------|
| **HTML** (preferred for creation) | PDF creation when Node.js + Playwright + Chromium are available | Paged.js + KaTeX/Mermaid |
| **ReportLab** (fallback) | No browser stack; simple or one-off PDFs | `pip install reportlab matplotlib` |
| **LaTeX** | User explicitly requests LaTeX/.tex/Tectonic | Tectonic |
| **md2pdf** | Swarm-assembled Markdown (`*.agent.final.md` / `*_sec{NN}.md`) with standard footnotes | `markdown2` + `xhtml2pdf` |
| **Process** | Existing PDFs: extract text/tables, merge, split, rotate, crop, fill forms, Office→PDF | `pikepdf`, `pdfplumber`, LibreOffice |

Prefer HTML when the browser stack already exists; do not install it just for one PDF. Use LaTeX only on explicit request. Read the plugin's route file before implementing when the plugin is present.

**Decision rules:** "Create a PDF / make a report / write a paper" → HTML else ReportLab; "Convert Markdown to PDF" → HTML else ReportLab (never the swarm md2pdf converter for ordinary Markdown); "Extract / merge / fill / convert DOCX-PPTX-XLSX" → Process.

**Output path:** write where the user asked; if that directory is not writable, fall back to `./outputs/` under the working directory, create it, and report the final path.

## Core constraints

1. **Language matches the user's query language** unless the user specifies otherwise.
2. **Length:** specific word count → within ±20%; page count → exactly (last page may be partial); range → inside it; minimum → no more than 2×. Never pad with bullet lists. Resume/CV → 1 page unless specified.
3. **Citations must be real** — search before writing anything uncertain; never fabricate references. Format: Chinese → GB/T 7714; English → APA; mixed → each per its language.
4. **Outline adherence:** follow a user-provided outline strictly; otherwise use the standard structure (academic: Intro → Methods → Results → Discussion → Conclusion; business: Exec Summary → Analysis → Recommendations; technical: Overview → Principles → Usage → Examples → FAQ).
5. **Mandatory visual QA** for every created or layout-edited PDF: render every page into a contact sheet (`python3 {skill_path}/scripts/pdf.py inspect <pdf> -o <qa-dir>` when the plugin is present; otherwise `pypdfium2` + Pillow). Inspect every page and every `low_content_page` warning — fix blank pages, orphan lines, clipping, overlaps, broken glyphs, then re-inspect. Do not claim success from file-open or page-count checks alone.

## Typical documents

- **Report/brief:** cover page, TOC, executive summary, sections with charts/tables, conclusion; charts via matplotlib (ReportLab) or Mermaid (HTML).
- **Academic paper:** follow the polished text from scholarly-polish mode; numbered sections, figure/table captions, real citation list in APA/GB-T-7714.
- **Campaign brief PDF:** export the campaign-plan output with the content-calendar table and KPI targets.
- **Process tasks:** text/table extraction with pdfplumber; merge/split/rotate/crop with pikepdf; fill forms per field names from `pikepdf` inspection; Office→PDF via `libreoffice --headless --convert-to pdf`.
