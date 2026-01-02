# Repository Guidelines

## Project Structure & Module Organization
- `app/` contains the Next.js App Router source (e.g., `app/page.tsx`, `app/layout.tsx`).
- `app/globals.css` holds global styles; Tailwind CSS is available via PostCSS.
- `public/` contains static assets served at the site root (e.g., `/favicon.ico`).
- Root configs: `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`.

## Build, Test, and Development Commands
- `npm run dev`: start the local development server at `http://localhost:3000`.
- `npm run build`: create a production build with Next.js.
- `npm run start`: run the production server from the build output.
- `npm run lint`: run ESLint to catch TypeScript/React issues.

## Coding Style & Naming Conventions
- TypeScript + React with the Next.js App Router.
- Follow existing formatting in `app/*.tsx` and `app/globals.css`; keep changes consistent.
- Use clear, component-focused names (e.g., `Header`, `HeroSection`) and file names that match exports.
- Run `npm run lint` before pushing changes.

## Testing Guidelines
- No automated test framework is currently configured.
- If you add tests, document the framework and add a corresponding script to `package.json`.

## Commit & Pull Request Guidelines
- Git history is minimal and does not show a commit message convention.
- Use short, imperative commit messages (e.g., “Add hero layout”).
- PRs should include a concise description, relevant context, and screenshots for UI changes.

## Configuration Notes
- Environment configuration is managed by Next.js; add `.env.local` if needed and document required vars.
