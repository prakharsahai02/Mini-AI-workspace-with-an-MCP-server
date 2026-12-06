# Daymark workspace

A learning project for building a small collaborative task workspace, then adding an AI task planner and an MCP server.

## Run it locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The current screen is a front-end prototype: you can add tasks and mark them complete, but the list resets when the page reloads.

## Learning path

1. **Current:** Explore the interactive task list in `src/app/page.tsx`. Notice how React state updates the screen.
2. **Next:** Add project and task storage in PostgreSQL so changes persist after a refresh.
3. Add server endpoints and input validation for task operations.
4. Add an AI endpoint that proposes a structured plan; validate the result and ask for approval before saving it.
5. Expose task operations as MCP tools.
6. Add accounts, live updates, and background automations as later milestones.

## Stack

- Next.js App Router and React
- TypeScript
- Tailwind CSS is installed; the starter screen uses custom CSS in `src/app/globals.css`.

## Learning notes

As you explore, ask: Where does the data live? What causes the screen to update? What should happen when the input is blank or invalid? This first screen keeps data in React state; later, the database will become the source of truth.
