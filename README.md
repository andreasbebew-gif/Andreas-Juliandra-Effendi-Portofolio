# kyr0 portfolio

Minimal static portfolio for Andreas Juliandra Effendi (`kyr0`). Plain HTML, CSS, and JavaScript; no build step and no image assets.

## Run locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Local PDFs

The writeup cards in `app.js` link directly to PDFs in `writeups/` and open them in a new tab. The expected filenames are:

- `code-challenge-2026.pdf`
- `techtomic-ctf-2026.pdf`
- `lappung-ctf-vol-3-2026.pdf`
- `itfest-ctf-2026.pdf`
- `theace-ctf-2026.pdf`
- `csc-ctf-contest-2026.pdf`

To add a future writeup, drop the PDF into `writeups/`, then add an object to the `writeups` array in `app.js` with `date`, `title`, `category`, `summary`, and `pdfUrl`. Use one of the existing filter categories.

## Profile data

`content/profile.json` stores the structured profile data. Achievements, certifications, and experience are rendered in `index.html` so their verified dates and credential URLs remain explicit.

## Projects

Verified authored projects are maintained in the `Projects` section of `index.html`. Add only projects with confirmed details and repository URLs.
