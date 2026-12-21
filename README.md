# The Personal Academic Website of Ouail Zakary

This is my personal [academic website](https://ozakary.github.io/) showcasing my research work, publications, teaching and software.

---
📄 Author: **Ouail Zakary**
- 📧 Email: [ouail.zakary@aalto.fi](mailto:ouail.zakary@aalto.fi)
- 🔗 ORCID: [0000-0002-7793-3306](https://orcid.org/0000-0002-7793-3306)
- 📁 Personal Website: [ozakary.github.io](https://ozakary.github.io/)
---

## Website Contents

- **Home** (`index.html`): Introduction, research topics, key numbers and news.
- **Research** (`research.html`): Main research topics with interactive figures.
- **Publications** (`publications.html`): Refereed articles with abstracts, data and code.
- **Preprints** (`preprints.html`): Submitted or under review manuscripts.
- **Conferences** (`conferences.html`): Talks, posters and workshops.
- **Teaching** (`teaching.html`): Courses and supervised students.
- **Software** (`software.html`): Code, datasets and tools.
- **Grants and Collaborations** (`grants.html`): Funding and collaborators.
- **CV** (`cv.html`): Academic path and downloadable documents.
- **Outside work** (`outside-work.html`): Interests, two cats and two small games.

## Technical Implementation

Plain HTML, CSS and JavaScript served by GitHub Pages, with no build step.

- Each page holds its markup in a `<template>` element and its interactive logic in a script that calls `DC.def(...)`.
- `js/dc.js` renders the templates (`{{value}}` holes, `<sc-for>` loops, `<sc-if>` conditions and `<dc-import>` components) with [Preact](https://preactjs.com/) (`js/preact.min.js`, MIT license in `js/preact-LICENSE.txt`).
- `css/site.css` holds the shared rules, including the phone layout.
- Each page also contains its first render as plain HTML, so it shows at once and the runtime then takes it over.
- Fonts (Roboto, Inter, Inter Tight, Space Mono, Source Serif 4) are self-hosted in `fonts/` under the SIL Open Font License (`fonts/LICENSE.txt`).

To view the site locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---

For any inquiries, please reach out through:
- University Email: [ouail.zakary@aalto.fi](mailto:ouail.zakary@aalto.fi)
- GitHub: [@ozakary](https://github.com/ozakary)
