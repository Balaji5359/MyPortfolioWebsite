# Project notes

- Research-first portfolio. Order of the home page: Hero → Research → JRF Journey teaser → PhD → Publications & Talks → Experience → Projects → Education/Skills/Certifications → Beyond research (tabs) → Contact. Keep B.Tech-era material inside "Beyond research".
- Content lives in `src/data/defaults.ts` (typed by `src/data/types.ts`). Every list section uses the generic `Item` shape so the admin editor (`src/components/admin/`) can edit it; field lists are in `src/lib/schema.ts`. When adding a new section, add its key to `types.ts`, `schema.ts` and `defaults.ts`.
- Never import images into the bundle. Media lives in S3 under `portfolio/`; reference it by key and render with `media()` from `src/lib/media.ts`.
- Styling: Tailwind with the tokens in `src/index.css` (`card-surface`, `chip`, `chip-research`, `btn-primary`, `btn-outline`, `eyebrow`, `container-page`). Headings use `font-serif`. Design mobile-first and check 375 / 768 / 1280 px.
- PhD Journey (`/phd-journey`) months are stored as their own content sections `phd-YYYY-MM` (one item each, block-based: see `src/lib/phd.ts`). The JRF Journey keeps its own table and API actions.
- Research items with a `parent` are workstreams shown inside that project.
- The footer is hidden on the log pages and the blog.
- Backend is a single Lambda (`backend/Portfolio_Message_Fn.py`), routed by `action`. Deploy with `backend/aws/setup.sh`.
