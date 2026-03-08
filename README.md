# Photography Studio Website

A luxury photography business site with a minimal, elegant UI. It supports both **B2C** (direct luxury clients) and **B2B** (industry partners and freelancers) through clear navigation and a dual-track inquiry form.

## Structure

### Main navigation
- **Home** — Full-screen hero video, studio manifesto, curated work
- **Portfolio** — By medium: Cinematography & Films, Fine Art Photography, Album Architecture & Design
- **The Feed** — Instagram-style grid with filters by medium, team credits, full-screen lightbox
- **The Studio** — Team/collective page with roles (Director of Photography, Lead Editor, etc.)
- **Inquire** — Primary booking page with conditional form (client vs industry)

### Footer / B2B
- **Industry Partners** — For photographers hiring the team (editing, cinematography, album design, second-shooting)
- **Join the Roster** — Freelancer intake for overflow work
- **Client Login** — Placeholder for future gallery delivery portal

## Tech stack

| Layer        | Choice              | Notes                                                |
|-------------|----------------------|------------------------------------------------------|
| Frontend    | React (Vite)          | Component-based, fast HMR                            |
| Styling     | Tailwind CSS v4      | Minimal, high-end look; serif + sans typography      |
| Animations  | Framer Motion        | Scroll reveals, lightbox, transitions                |
| Backend     | Java 17, Spring Boot | REST APIs, validation, JPA                           |
| Database    | MySQL                | Relational: inquiries, media, credits, team         |
| Media       | (Configure later)    | AWS S3 or GCS + CDN (Cloudinary/CloudFront)          |

## Running the project

### Frontend (standalone)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. The **Feed** and **Portfolio** pages fetch from `GET /api/feed` when the backend is running, and fall back to local data otherwise. **Inquire** and **Join the Roster** forms POST to the backend (proxied when both are running).

### Backend
1. Install Java 17+ and Maven. Create a MySQL database (or let the app create `studio_db` if allowed).
2. Configure `backend/src/main/resources/application.yml` or env vars: `DB_USERNAME`, `DB_PASSWORD`.
3. Run:
```bash
cd backend
mvn spring-boot:run
```
4. On first run, seed data is inserted: 8 media items (with credits) and 5 team members. Form submissions from **Inquire** (`POST /api/inquiries`) and **Join the Roster** (`POST /api/roster-applications`) are stored in the database.

## Features implemented

- **Premium UI/UX**: Muted palette, negative space, Cormorant Garamond + DM Sans, smooth scroll and fade-ins.
- **Immersive lightbox**: Full-screen, dark backdrop; media and credits on click from The Feed and portfolio categories.
- **Dual-track inquiry**: “Luxury client” vs “Industry professional” with conditional fields (event/planner/vision vs service needed/event details/company). Submits to `POST /api/inquiries`; error message shown on failure.
- **Join the Roster**: Freelancer application form wired to `POST /api/roster-applications` with loading and error states.
- **Feed from API**: Home, The Feed, and Portfolio category pages use `useFeed()` to load from `GET /api/feed` (and `?medium=…`) with fallback to local data; loading spinners while fetching.
- **Service-based filtering**: Feed filtered by medium (cinematography, fine-art, album-design); same taxonomy in the backend and seed data.
- **Performance**: Lazy-loaded images in the feed; ready for CDN-backed media URLs and caching.

## Media storage and CDN (production)

- Store 4K video and high-res images in **AWS S3** or **Google Cloud Storage**.
- Serve via **Cloudinary** or **AWS CloudFront** (or similar) and set `thumbnailUrl` / `fullSizeUrl` in the `Media` entity (or via your upload pipeline).
- Use `app.media.cdn-base-url` (or equivalent) in the backend when generating media URLs.

## License

Private / All rights reserved.
