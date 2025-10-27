# Project Memory - TigerBeetle Dashboard

## Critical Rules

### Process Management
- **NEVER kill node.exe process completely** - this kills Claude Code itself
- When stopping dev servers, use `Ctrl+C` or targeted process termination only
- Always check process names before killing any node processes

## Project Information

### Tech Stack
- Next.js 15 with App Router
- React 19
- TypeScript (strict mode)
- Prisma ORM for database
- NextAuth v5 for authentication
- Tailwind CSS 4 for styling
- Vitest + Playwright for testing

### Project Structure
- Source code: `/src`
- API routes: `/src/app/api`
- Tests: `/tests` (organized by type: e2e, api, integration, unit)
- Documentation: `/docs`
- Configuration files at root level

### Code Style
- Use 2-space indentation
- Prefer TypeScript strict mode
- Use functional components in React
- Use async/await over promises

### Testing
- Test framework: Vitest for unit/integration tests
- E2E framework: Playwright
- Tests organized in `/tests` directory by type
- **ALWAYS create tests in the dedicated `/tests` folder** - never in project root
- Organize tests by type: `/tests/e2e`, `/tests/api`, `/tests/integration`, `/tests/unit`

## Workflow Preferences
- Keep node_modules and dist folders intact during cleanup
- Don't auto-update dependencies without review
- Use verbose, descriptive variable names
