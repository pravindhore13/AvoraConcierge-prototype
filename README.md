# Avora Concierge (React Prototype)

White-first prototype for DIFC C-suite members and DIFC managers.

Avora is the **platform** — DIFC managers operate the desk; members ask and track. No auth, backend, or brand onboarding.

## Portals

| Route | Who | What |
|-------|-----|------|
| `/` | Shared | Portal picker |
| `/member` | Member classic | White butler — greeting, Avora AI, Today / Past |
| `/member-studio` | Member Studio | Interactive color moods, flip cards, orbit, chat |
| `/member/requests/:id` | Member | Status trail |
| Events | Member Today / Studio Orbit / Management Calendar | Pictorial sport & concert cards with expandable venue details |
| `/management` | DIFC Manager | Live queue |
| `/management/overview` | DIFC Manager | 6 KPIs, graphs, top requesters, joiners/renewals rail |
| `/management/member-assist` | DIFC Manager | Call desk — member search, choices, AI suggestions |
| `/management/requests/:id` | DIFC Manager | Detail, taste snapshot, status actions |
| `/management/enquiries` … `/settings` | DIFC Manager | All workspace menus with mock clickable flows |

## Demo flow

1. Open **Member** — see personalized home (gold → polo-style recommendations, upcoming meets/talks).
2. Type an intent → **Arrange this**.
3. Open **Management** — the same request appears in the queue.
4. Open the request → **Mark as Arranging** → **Mark as Confirmed**.
5. Return to Member status — chip and trail update.
6. On Member home, click **Gold taste** or a gold/polo card — **For you** reorders toward similar matches.

## Run

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build   # typecheck + production build
```

## Stack

- Vite + React + TypeScript
- React Router
- In-memory request store (shared across portals)
- CSS variables — white canvas, DIFC midnight blue `#002F6C`

## Persona

**Sheikh Khalid Al Rashidi** — family principal; gold-tier hospitality, polo, quiet dining, leader talks.
