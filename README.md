# RecoverFlow AI

Intelligent revenue recovery agent — monorepo with a React client and a Node/Express server, wired to PostgreSQL via Prisma.

## Structure

```
recoverflow-ai/
├── client/          React frontend (Vite)
├── server/          Node/Express API + AI agents + Prisma/PostgreSQL
├── docs/            Architecture notes
└── package.json     Root scripts (runs client + server together)
```

## Quick start

```bash
npm install               # installs root, client, server (via workspaces)
cp server/.env.example server/.env      # fill in DATABASE_URL, ANTHROPIC_API_KEY, RAZORPAY keys
cp client/.env.example client/.env
npx prisma migrate dev --schema=server/prisma/schema.prisma
npm run dev                # runs client (5173) + server (4000) concurrently
```

## Where things live

| I want to... | Go to |
|---|---|
| Add a reusable UI piece (button, card, table) | `client/src/components/common` |
| Add a page/screen | `client/src/pages` |
| Call the backend from the UI | `client/src/services` |
| Change how a recovery case is detected/diagnosed/decided | `server/src/services` |
| Add/change a database table | `server/prisma/schema.prisma` |
| Add an API endpoint | `server/src/routes` + `server/src/controllers` |
| Change policy limits (max retries, cooldown) | `server/src/services/policyGuard.js` |
