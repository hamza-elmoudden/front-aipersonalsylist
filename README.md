# AI Stylist — front end

React + TypeScript + Vite client for the NestJS backend in `../aipersonalsylist`.

## Run

```bash
# 1. backend (port 3000)
cd ../aipersonalsylist && npm run db:up && npm run start:dev

# 2. front end (http://localhost:5173)
npm install && npm run dev
```

`/api/*` is proxied to the backend, so no CORS setup is needed. To use another backend
address, set `API_TARGET` (e.g. in `.env.local`). When deploying the build, route `/api/`
to the backend (prefix stripped) or set `VITE_API_URL` and enable CORS there.

AI features need `OPENROUTER_API_KEY` and `OPENROUTER_MODEL` in the backend `.env`.

## Languages

English, French and Arabic (right to left), chosen with the menu in the navigation bar. The
choice is sent to the backend as `Accept-Language`, so server messages and outfit text match.
UI text lives in `src/i18n.ts`.

## Pages

| Page | Backend routes |
| --- | --- |
| `/login`, `/register` | `GET /`, `POST /auth/login`, `register`, `refresh` (automatic) |
| `/` | `GET /wardrobe/items`, `POST /analysis/batch-reanalyze` |
| `/wardrobe/new` | `POST /wardrobe/items/upload`, `POST /upload/image`, `POST /analysis/analyze`, `POST /wardrobe/items` |
| `/wardrobe/:id` | `GET/PATCH/DELETE /wardrobe/items/:id`, `POST …/worn`, `GET /analysis/items/:id`, `POST …/reanalyze`, `POST /outfits/regenerate/:itemId` |
| `/outfits`, `/outfits/generate` | `GET /outfits`, `POST /outfits/generate` |
| `/outfits/:id` | `GET/DELETE /outfits/:id`, `POST …/favorite`, `POST …/rate` |
| `/profile` | `GET/PUT /user/profile`, `PUT/GET/DELETE /user/photos/:type`, `POST /analysis/profile` |
| `/subscription` | `GET /subscription`, `POST /subscription/upgrade` |
