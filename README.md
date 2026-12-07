# Carolina Capilla, portfolio

My personal portfolio site, built with Nuxt 4, Vue 3, TypeScript and Tailwind CSS. I am a software engineer working on backend and AI integrations.

## What is on the site

- **Home**: introduction, highlights and the CRM integration service as the featured project.
- **Work** (`/work`): every project, filterable by technology, including two case studies:
  - CRM integration service (`/work/crm-integration-service`)
  - Portfolio assistant (`/work/portfolio-assistant`)
- **About** (`/about`): experience, studies, skills and a CV to download.
- **Terminal view** (`/terminal`): an optional way to explore the site by typing commands such as `help`, `projects` and `ask <question>`, with a plain text mode. Ways in: the footer link, Ctrl+backtick on any page (it also leaves the terminal), the command palette, `terminal()` in the browser console and the 404 page. Every response carries an `X-Shell` header pointing to it.
- **CV for the command line**: `curl <site>` prints the CV as text, `/cv.txt` is the same without colours, and `/cv.json` (or `Accept: application/json` at `/`) returns it as [JSON Resume](https://jsonresume.org). All three are built from `about.ts` and `work.ts` in `server/utils/cv.ts`. `/healthz` answers whether I am open to work.
- **Unlisted terminal commands**, left out of `help` on purpose: `curl` (the same CV, `/cv.json` or `/healthz`), `systemctl status carolina`, `git log`, `git status`, `man carolina`, `sudo hire carolina` (opens the contact form) and `rm`.
- **Ask my assistant**: a chat panel for questions about my work. It calls the portfolio assistant API when one is configured and shows demo answers otherwise.
- **Command palette**: Cmd+K on macOS, Ctrl+K elsewhere.
- **Contact form** that opens the visitor's email app.
- Light and dark themes (dark by default) and responsive layouts.

## Tech stack

- Nuxt 4, Vue 3, TypeScript
- Tailwind CSS 4, through `@tailwindcss/vite`
- `@nuxt/icon` (Iconify icons), `@nuxtjs/color-mode`, `@headlessui/vue`, `motion-v`, `@vueuse/nuxt`
- ESLint and Prettier
- GitHub Actions runs lint and a production build on every push and pull request

## Getting started

You need Node.js 22 or later and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

The site runs at `http://localhost:3000`.

### Connecting the assistant

The chat panel reads `NUXT_PUBLIC_ASSISTANT_API_URL`:

- Empty (the default): the panel uses built-in demo answers.
- Set to the base URL of the portfolio assistant API, for example `http://127.0.0.1:8001` when it runs locally: questions go to the real assistant.

The assistant itself is a separate Python service (FastAPI).

## Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview the production build
npm run generate     # Static site (SSG)
npm run lint         # ESLint
npm run lint:fix     # ESLint with fixes
npm run format       # Prettier check
npm run format:fix   # Prettier with fixes
```

## Project structure

```
app/
├── assets/css/main.css    # Global styles
├── components/            # Page sections, case study template, assistant panel, command palette, terminal
├── composables/           # Assistant API client, open and close state for site-wide overlays
├── data/                  # Site content: about, work, case studies, terminal, commands, theme classes
├── error.vue              # 404 and error page, styled as a shell
├── plugins/               # Ctrl+` shortcut, console note and terminal() for DevTools
├── pages/
│   ├── index.vue          # Home
│   ├── about.vue          # About
│   ├── terminal.vue       # Terminal view
│   └── work/
│       ├── index.vue                     # All projects with filters
│       ├── crm-integration-service.vue   # Case study
│       └── portfolio-assistant.vue       # Case study
└── types/project.ts       # Project and ProjectTag types

server/
├── middleware/cli.ts      # Text or JSON CV at / for curl and JSON clients
├── routes/                # /cv.json and /cv.txt
└── utils/cv.ts            # Builds the CV as text and as JSON Resume

public/                    # Images, social preview image, CV PDF
```

## Editing content

Content lives in `app/data/`, so most changes need no component edits.

- `about.ts`: name, role, location, languages, social links, the CV download (`Carolina-Capilla-CV.pdf` in `public/`), introduction, experience, studies and skills.
- `work.ts`: the project cards. Each card needs `id`, `title`, `description` and `image`. Optional fields: `tags` (a name plus an Iconify icon), `to` for a page on this site, `link` for a live demo and `source` for the code.
- `case-studies.ts`: the case study pages. To add one, add its data there and create `app/pages/work/<slug>.vue` that renders `<CaseStudyArticle :page="..." />`.
- `terminal.ts`: the terminal view's commands and output.

Images go in `public/`. `portfolio-home.png` (1200 by 630) is the social preview image; `portfolio-card.png` is the picture on the Portfolio website card.

Icons use the Iconify format `collection:name`, for example `simple-icons:laravel`. Browse them at [Iconify](https://icon-sets.iconify.design/).

## Deployment

The site deploys to Vercel with the Nuxt preset and `npm run build`. To connect the chat panel there, set `NUXT_PUBLIC_ASSISTANT_API_URL` in the project's environment variables; without it the panel shows demo answers.

For a static host, run `npm run generate` and upload `.output/public`.
