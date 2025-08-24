# Agent Guidelines for this oclif plugin

## Commands

- **Build:** `npm run build` (TypeScript compilation)
- **Lint:** `npm run lint` (ESLint check)
- **Format:** `npm run format` (Prettier formatting)
- **Test:** `npm run test` (Node.js test runner)
- **Single test:** `node --test test/specific-test.test.ts`

## Code Style

- **ES Modules:** Use `import/export` syntax (type: "module")
- **TypeScript:** Strict typing required, use `.ts` extensions
- **Imports:** Named imports preferred, group external before local
- **Formatting:** Single quotes (Prettier config), 2-space indentation
- **Classes:** PascalCase for classes, extend oclif `Command` base class
- **Methods:** camelCase, async/await for Promise handling
- **Files:** kebab-case for filenames, place commands in `src/commands/`

## Framework

- **oclif:** CLI framework for commands in `src/commands/`
- **Testing:** Node.js built-in test runner with `node:assert`
- **Linting:** ESLint with TypeScript rules and recommended configs
