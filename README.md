# WARDENCLYFFE CLUB — THE DIGITAL UNIVERSE

> **Explore. Learn. Innovate.** • **Think Beyond. Build Beyond.**

A futuristic 3D Scientific Laboratory experience built with **HTML5, CSS3, JavaScript, Three.js, GSAP, Supabase, and Vite**, paired with a dedicated **Admin Command Dashboard** (`/admin.html`).

## Laboratory Chambers
1. **01 — The Entrance**: 3D Wardenclyffe energy portal, interactive mouse camera parallax, sound activation, and `ENTER THE EXPERIENCE`.
2. **02 — About Wardenclyffe**: Core Atrium featuring an articulated 3D digital lab researcher tracking cursor position, animated club statistics, Mission, Vision, and Values.
3. **03 — Our Universe**: Interactive 7-Domain Holographic Matrix (`Electronics`, `Arduino`, `Programming`, `Linux`, `AI`, `Robotics`, `Innovation`).
4. **04 — The Members**: Filterable member dossiers with specialties, roles, and skills.
5. **05 — Innovation Lab**: Club prototypes & experiments with detailed technical modals (images, videos, tech stacks).
6. **06 — Events & Activities**: Workshops, competitions, trainings, media gallery, and **Fullscreen Event Presentation Mode**.
7. **07 — Join the Universe**: Live join request uplink directly connected to the Admin Dashboard.

## Quick Start
```bash
npm install
npm run dev
```
- Public 3D Lab: `http://localhost:5173/`
- Admin Dashboard: `http://localhost:5173/admin.html`

## Connecting Supabase (Optional — Works Out-of-the-Box in Local Lab Store Mode)
1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
2. Add your Supabase Auth user UID to `public.admin_users`.
3. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (or paste them inside **Admin -> Supabase Config**).
