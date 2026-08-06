# Segun Badmus Portfolio

A local-only portfolio web app built with Next.js, React, TypeScript, and Tailwind CSS.

The original page structure and visual design are intact:

- Home
- About
- Projects
- Publication
- Contact

AWS, deployment, Docker, static export upload, and email-provider setup are not required to run this app locally.

## Requirements

- Node.js 24.x
- pnpm via Corepack

Check the Node version:

```bash
node -v
```

Enable pnpm:

```bash
corepack enable
corepack use pnpm@10.28.0
```

## Run The App

Install dependencies:

```bash
pnpm install
```

Start the Next.js development server:

```bash
pnpm dev
```

Open:

```text
http://localhost:3000
```

## Useful Commands

Build the app:

```bash
pnpm build
```

Run the production server after building:

```bash
pnpm start
```

Check TypeScript:

```bash
pnpm type-check
```

## Project Structure

```text
src/app/          Next.js App Router pages and layout
src/components/   UI components, layout, and page sections
src/data/         Static portfolio content
src/lib/          Shared utilities and schemas
public/           Images and static assets
```

## Notes

The contact form is now a local UI form. It validates input, shows loading and success states, and does not send email or call an API.
