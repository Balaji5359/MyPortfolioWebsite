# Project notes

- Research-first portfolio. Order of the home page: Hero → Research → JRF Journey teaser → PhD → Publications & Talks → Experience → Projects → Education/Skills/Certifications → Beyond research (tabs) → Contact. Keep B.Tech-era material inside "Beyond research".
- Content lives in `src/data/defaults.ts` (typed by `src/data/types.ts`). Every list section uses the generic `Item` shape so the admin editor (`src/components/admin/`) can edit it; field lists are in `src/lib/schema.ts`. When adding a new section, add its key to `types.ts`, `schema.ts` and `defaults.ts`.
- Never import images into the bundle. Media lives in S3 under `portfolio/`; reference it by key and render with `media()` from `src/lib/media.ts`.
- Styling: Tailwind with the tokens in `src/index.css` (`card-surface`, `chip`, `chip-research`, `btn-primary`, `btn-outline`, `eyebrow`, `container-page`). Headings use `font-serif`. Design mobile-first and check 375 / 768 / 1280 px.
- JRF Journey (`/jrf-experience`) and PhD Journey (`/phd-journey`) share one block-based tool (`src/components/journey/`, `src/lib/journey.ts`, `src/lib/useJourney.ts`), grouped by year then month. Months are content sections `jrf-YYYY-MM` / `phd-YYYY-MM`; year summaries are `jrf-year-YYYY` / `phd-year-YYYY`. Older JRF months still come from the JRF_Experience table (converted with `fromLegacy`); a saved section with the same month id overrides them. Every month from the journey's `start` (in `JOURNEYS`) to today is shown automatically: visitors see the current month as in progress; admins get a "Write" card for each unwritten month. Text fields use the Markdown subset in `src/components/journey/RichText.tsx`.
- Research items with a `parent` are workstreams shown inside that project.
- The footer is hidden on the log pages and the blog.
- Drop (`/drop`) is a private transfer space for the owner: passkey-only `drop_*` actions, table `Portfolio_Drop`, files under `private/drop/` in S3 (never public; shown through signed links that expire). Logo click opens Home / Drop when in admin mode.
- Backend is a single Lambda (`backend/Portfolio_Message_Fn.py`), routed by `action`. Deploy with `backend/aws/setup.sh`.
