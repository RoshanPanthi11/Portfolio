# Roshan Panthi: portfolio

Personal portfolio of Roshan Panthi, full stack developer in Kathmandu.
Live at https://portfolio-seven-ivory-43.vercel.app

Built with React 19, Vite, Tailwind CSS v4 and Framer Motion.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # oxlint
```

## Editing content

All content lives in `data/`, so most updates never touch a component:

| File | What it holds |
| --- | --- |
| `data/profile.js` | Name, email, links, resume path, location and the availability line |
| `data/projects.js` | Every project: problem, features, your part on team projects, tech, links, preview |
| `data/skills.js` | Skill groups. Each skill's `match` lists the project technologies that count as using it |
| `data/experience.js` | Work and education timeline (newest first) |
| `data/traces.js` | The request paths replayed by the diagram in the hero |

Project previews are either a screenshot (`kind: "image"`, WebP files in `src/assets/projects/`)
or, for projects without a UI, their real API surface (`kind: "code"`).

To replace the CV, put the new PDF in `public/` and update `resume` in `data/profile.js`.

## Contact form

The message form uses EmailJS and only appears when these variables are set (locally in `.env`,
in production in the Vercel project settings):

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Without them the Contact section still shows email, LinkedIn, GitHub and the CV.

## Design notes

- Palette: night navy `#0A1328`, marigold `#F5B041`, glacier blue `#8CB8FF` (tokens in `src/index.css`)
- Type: Mona Sans (variable width, self-hosted in `public/fonts/`); JetBrains Mono only for code
- Motion respects `prefers-reduced-motion` everywhere
