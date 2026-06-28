# AI-Powered Helpdesk Dashboard

An AI-powered enterprise helpdesk dashboard built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **AWS serverless** infrastructure, and **AI/RAG** capabilities.

It ships with a built-in local dev API so it runs fully offline — no cloud credentials required for portfolio/demo use.

## ✨ Features

- **Dashboard** — real-time metrics, ticket volume, and SLA overview
- **Tickets** — live ticket feed with Server-Sent Events (SSE) streaming
- **AI Agents** — AI agent orchestration panel
- **Knowledge Base** — RAG-style knowledge management
- **Security** — posture & audit view
- **Theming** — light/dark mode via `next-themes`
- **Local API** — mock DynamoDB layer + in-memory event bus for offline use

## 🛠️ Tech Stack

| Layer        | Technology                                                          |
| ------------ | ------------------------------------------------------------------- |
| Framework    | Next.js 14 (App Router, Server Components)                          |
| Language     | TypeScript                                                          |
| Styling      | Tailwind CSS, tailwindcss-animate, shadcn/ui                        |
| UI primitives| Radix UI                                                            |
| Data fetching| TanStack React Query                                                |
| Charts       | Recharts                                                            |
| Forms        | React Hook Form + Zod                                               |
| Cloud (opt.) | AWS CDK, DynamoDB, Cognito, Lambda                                  |

## 🚀 Getting Started

### Prerequisites

- Node.js **>= 20**

### Install & Run

```bash
npm install        # install dependencies
npm run dev        # start dev server → http://localhost:3000
```

### Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the dev server                     |
| `npm run build`     | Create an optimized production build     |
| `npm run start`     | Run the production build                 |
| `npm run lint`      | Lint with ESLint                         |
| `npm run typecheck` | Type-check without emitting              |
| `npm run test`      | Run the unit test suite (Vitest)         |
| `npm run deploy:cdk`| Deploy AWS infrastructure via CDK        |

## 📁 Project Structure

```
src/
├── app/                # Next.js App Router routes + API routes
│   ├── api/            # Local dev API (tickets, ai, knowledge, ...)
│   ├── dashboard/
│   ├── tickets/
│   ├── agents/
│   ├── knowledge/
│   └── security/
├── components/         # UI components (ui/, layout/, pages/, shared/)
├── lib/                # Business logic, db, ai, mock-data, helpers
└── types/              # Shared TypeScript types
```

## 🔒 Environment

Copy `.env.example` to `.env.local` and fill in values. The app runs without any
environment variables in local/demo mode using the built-in mock data layer.

## 📄 License

This project is intended for portfolio/demo purposes.
