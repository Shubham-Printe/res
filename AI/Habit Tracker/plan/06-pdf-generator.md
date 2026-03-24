# Phase 6: Printable PDF Generator ("Analog Focus")

Digital tools are great, but sometimes writing things down on paper reinforces the habit loop. This phase bridges the digital and physical worlds.

## 1. Why PDF?

- **Hybrid Workflow:** Some users prefer to track on paper during the day and "sync" to the app later, or vice versa.
- **Commitment Device:** Printing a monthly calendar and sticking it on the fridge is a strong physical reminder.

## 2. Technology: `react-pdf`

- **Choice:** `react-pdf` (specifically `@react-pdf/renderer`).
- **Why:**
  - It allows us to build PDFs using React Components (`<Document>`, `<Page>`, `<View>`, `<Text>`).
  - It is much more maintainable than "drawing" on a canvas coordinate system (like with `jspdf`).
  - It supports server-side generation, so we can generate the PDF on the fly when the user clicks "Download".

## 3. Features

- **Blank Templates:** A generic monthly grid that anyone can use.
- **Pre-filled Templates:**
  - We fetch the user's _current_ active habits.
  - We generate a PDF where the rows are already labeled with "Drink Water", "Read", etc.
  - The user just prints it and starts checking boxes.
