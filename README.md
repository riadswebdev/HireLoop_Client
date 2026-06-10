# hireloop-smarter-client

Client application for HireLoop — a Next.js App Router project with authentication and MongoDB.

Table of contents

- Project overview
- Tech stack
- Getting started
- Environment variables
- Development
- Project structure
- Authentication & database
- Known issues & troubleshooting
- Security
- Contributing
- License

## Project overview

`hireloop-smarter-client` is a Next.js application using the App Router. It provides a frontend for a hiring platform with authentication powered by `better-auth` and a MongoDB backend. The UI components are implemented with `@heroui/react` and TailwindCSS.

## Tech stack

- Next.js (App Router)
- React 19
- TailwindCSS
- Better Auth (`better-auth`)
- MongoDB (`mongodb`)
- UI components: `@heroui/react`, `lucide-react`, `react-hot-toast`

## Getting started

Prerequisites

- Node.js (recommended: 18+)
- npm (or yarn/pnpm)
- A MongoDB instance (Atlas or self-hosted)

Install dependencies

```bash
npm install
```

Run locally

```bash
# start dev server
npm run dev
```

Build for production

```bash
npm run build
npm run start
```

Run linter

```bash
npm run lint
```

## Environment variables

Create a `.env` file in the project root (this file should never be committed). Example variables required by this project:

```
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URI=your_mongodb_connection_string
AUTH_DB_NAME=your_auth_database_name
```

The repository currently contains a `.env` file in development — ensure you do not commit secrets to the remote repository.

## Development

- Dev server: `npm run dev`
- Production build: `npm run build`
- Lint: `npm run lint`

If you see transform/parse errors during development, try cleaning the Next.js build cache and restarting the server:

```bash
rm -rf .next
npm run dev
```

## Project structure (key files)

- `src/app` — application routes and pages (App Router)
  - `src/app/auth/signin/page.jsx` — sign-in page
  - `src/app/auth/signup/page.jsx` — sign-up page
  - `src/app/api/auth/[...all]/route.js` — auth API route
- `src/components` — UI components (`Navbar`, `Footer`, etc.)
- `src/lib/auth.js` — server-side Better Auth configuration
- `src/lib/auth-client.js` — client auth helper

## Authentication & database

Authentication is implemented using `better-auth` with the MongoDB adapter. The server-side configuration is located in `src/lib/auth.js` and the client helper in `src/lib/auth-client.js`.

Important note: `src/lib/auth.js` currently instantiates `new MongoClient(process.env.MONGODB_URI)` at module scope. In environments that create many short-lived server instances (serverless), create/reuse a cached client instance (e.g., store it on `globalThis`) to avoid connection exhaustion.

## Known issues & troubleshooting

The development logs contain repeated parse/compilation errors pointing at `src/app/auth/signup/page.jsx`. The errors include messages like "Expression expected" and "Expected '(' got 'ident'". Possible causes and recommended steps:

1. Clean build cache and restart dev server:

```bash
rm -rf .next
npm run dev
```

2. Run the linter to surface syntax issues:

```bash
npm run lint
```

3. Inspect `src/app/auth/signup/page.jsx` for accidental leftover tokens or malformed code. The file in this repo appears syntactically valid; the errors may be from stale compiled artifacts.

4. If you changed `package.json` or Babel/plugins, make sure transformations are compatible with the project (e.g., `babel-plugin-react-compiler` may cause unexpected transforms).

## Security

- Never commit `.env` or any file containing secrets. This repo's `.gitignore` contains `.env*`, which prevents accidental commits. If secrets were accidentally committed, remove them from the repo history and rotate credentials immediately.

Commands to untrack the local `.env` and ensure it is ignored:

```bash
git rm --cached .env
git commit -m "chore: remove .env from repository"
# rotate any secrets that were exposed
```

## Project Analysis

The following analysis was performed on the repository and included here for reference.

### Project Analysis — hireloop-smarter-client

Date: 2026-06-10

## Summary

- **Stack**: Next.js (App Router), React 19, TailwindCSS, Better Auth, MongoDB.
- **Structure**: UI lives under `src/app` and `src/components`; auth logic in `src/lib` (`auth.js`, `auth-client.js`).

## Dependencies of note

- **Auth & DB**: `better-auth`, `@better-auth/mongo-adapter`, `mongodb` (MongoClient used server-side).
- **UI**: `@heroui/react`, `lucide-react`, `react-hot-toast`.
- **Build**: `next` 16, `tailwindcss` 4.

## Findings & Risks

- **Secrets in workspace**: A `.env` file exists with `BETTER_AUTH_SECRET` and `MONGODB_URI`. Do NOT commit this file or its values. If this file was committed previously, remove it from the repo history and rotate credentials immediately.
- **Dev logs show parse errors**: Dev logs in `.next/dev/logs` indicate repeated parsing/compilation errors pointing at `src/app/auth/signup/page.jsx` (various "Expression expected" / "Expected '(' got 'ident'" messages). Current source appears syntactically valid, so these errors may come from cached/compiled artifacts or an earlier edit. Rebuild/clean caches to confirm.
- **MongoClient instantiation**: `src/lib/auth.js` creates `new MongoClient(process.env.MONGODB_URI)` at module scope. In serverless or frequent reload environments, ensure the client is reused (cache on global) to avoid too many connections.
- **Console logs**: `console.log` calls appear in `src/app/auth/signin/page.jsx` (used in catch blocks). Consider removing or gating these behind a debug flag.

## Recommendations

1. Ensure `.env` is ignored (it is in `.gitignore`) and never commit secrets. If secrets were committed: run `git rm --cached .env` and rotate credentials.
2. Clean the Next build cache and restart dev server to reproduce the parsing error:

```bash
rm -rf .next
npm run dev
```

3. Run static checks and linter:

```bash
npm run lint
```

4. Update `src/lib/auth.js` to reuse `MongoClient` across reloads (cache on `globalThis`), especially for serverless deployments.

5. After addressing issues, run `npm run build` to verify production build is clean.

## Immediate actions performed

- Created this `ANALYSIS.md` summarizing the repository and recommended next steps.

---

## Contributing

Contributions are welcome. Please open issues or pull requests and follow these steps:

1. Fork the repository
2. Create a feature branch
3. Run tests and linting where applicable
4. Open a pull request with a clear description of changes

## License

No license specified. Add a `LICENSE` file if you wish to make the project open-source.
