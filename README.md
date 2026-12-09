# D1.3 Mutation and Gene Editing

**Live lesson:** https://d13-mutation.vercel.app/

An interactive, single-page IB Biology 2025 lesson for **Theme D · D1.3 Mutation and Gene Editing**, covering study guide pages 50–54 (PDF pages 58–62). The design follows the BioAtlas visual language of the Cladistics lesson, with a new structure and content built specifically for D1.3.

## What is inside

The lesson opens with a starter and a What/Why/How overview, then works through every syllabus point with a clear **SL** or **HL** badge. SL modules cover the molecular basis of mutation, base substitutions, insertions and deletions, reading frames, mutagens, randomness, inheritance and cancer. HL modules cover gene knockout, CRISPR–Cas9 and conserved gene sequences, including the PP13 and histone H4 examples. Each module combines diagrams, exam-style checks and short explanations.

A 20-term glossary gives each key term in English with a Traditional Chinese definition. The plenary closes with twelve flashcards, an eleven-question exam check, command-term guidance and an exit ticket. Two videos are embedded: Amoeba Sisters on mutations (SL) and TED-Ed on CRISPR (HL).

## Run locally

```bash
npm run build
npm run dev
```

The local server prints a URL, normally `http://localhost:4173/`. There are no runtime dependencies; the build copies the static files into `dist/`.

## Structure

| Path | Purpose |
|---|---|
| `index.html` | Lesson content and page structure |
| `src/data.js` | Objectives, glossary, flashcards, quiz and scenario data |
| `src/main.js` | Navigation, theme toggle and all interactive activities |
| `src/styles.css` | Visual system, responsive layout and dark theme |
| `assets/figures/` | Local images and original SVG diagrams |
| `assets/SOURCES.md` | Image credits, sequence data and video sources |
| `tools/make_figures.py` | Generator for the original SVG diagrams |
| `dist/` | Production build committed for static hosting |

## Credits

Content is based on Andrew Allott's *Biology Study Guide* (3rd edition, Oxford University Press, 2023) and the IB Biology Guide (first assessment 2025). Image credits and licences are listed in [`assets/SOURCES.md`](assets/SOURCES.md) and in the page footer. The original diagrams are released with the project; third-party images retain their stated licences.

Prepared by Joyce Ho for the Biology-JH collection.
