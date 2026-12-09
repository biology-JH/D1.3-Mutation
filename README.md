# D1.3 Mutation and Gene Editing

**Live lesson:** https://d13-mutation.vercel.app/

An image-led IB Biology 2025 lesson for **Theme D · D1.3 Mutation and Gene Editing**, based on the study guide's printed pages 50–54 (PDF pages 58–62). The page follows the BioAtlas visual language of the Cladistics lesson but uses its own content and structure.

## What is inside

The lesson is split into two tabs so that the reading load stays light:

- **Part 1 — SL core (D1.3.1–D1.3.7):** starter, What/Why/How, seven modules on mutation types, substitutions, reading frames, replication and repair errors, mutagens, non-random mutation patterns, germline versus somatic inheritance and cancer, plus the Nature of Science issue of commercial genetic testing and a collapsible 17-term bilingual glossary.
- **Part 2 — HL extension + plenary (D1.3.8–D1.3.10):** knockout libraries, an eight-stage prime-editing animation with a Sicilian Rouge High GABA tomato case study, conserved sequences, a Nature of Science ethics discussion, two videos, and a plenary with eight flashcards, eight exam-style checks and an exit ticket.

Every reading paragraph is at least **22px** on desktop and mobile. Small type is reserved for labels, badges and image credits. Key terms appear in English with Traditional Chinese translations, and every module is clearly marked **SL** or **HL**.

The fixed lesson menu starts hidden so the hero remains uncluttered. A floating **Lesson menu** button opens it; it can be closed with the close button, Escape, or a click outside. On mobile, the Part navigation opens automatically inside the menu.

## Run locally

```bash
npm run build
npm run dev
```

The local server prints a URL, normally `http://localhost:4173/`. There are no runtime dependencies; the build copies the static files into `dist/`.

## Structure

| Path | Purpose |
|---|---|
| `index.html` | Two-tab lesson content and page structure |
| `src/data.js` | Glossary, flashcards, quiz, CRISPR steps, somatic scenarios and video data |
| `src/main.js` | Part tabs, hash routing, collapsible menu, progress, CRISPR stepper and all interactive activities |
| `src/styles.css` | 22px editorial visual system, large figures, collapsible header and responsive layout |
| `assets/figures/` | Local images, video thumbnails and original SVG diagrams |
| `assets/SOURCES.md` | Image credits, sequence data and video sources |
| `tools/make_figures.py` | Generator for the original SVG diagrams |
| `dist/` | Production build for static hosting |

## Credits

Content is based on Andrew Allott's *Biology Study Guide* (3rd edition, Oxford University Press, 2023) and the IB Biology Guide (first assessment 2025). Image credits and licences are listed in [`assets/SOURCES.md`](assets/SOURCES.md) and beside the relevant figures. The original diagrams are released with the project; third-party images retain their stated licences.

Created by Ms. Joyce Ho.
