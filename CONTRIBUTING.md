# Contributing

Thank you for your interest in the Manniththalai Sivan Kovil web platform. This repository is maintained primarily as a public engineering portfolio showcasing the architecture and implementation of the project.

## Guidelines

1. **Fork & Branch**: Create a descriptive feature or bug-fix branch from `main` (for example, `fix/gallery-lazy-loading`).
2. **Code Quality**:
   - Follow the existing TypeScript, React, and ESLint conventions (`npm run lint`).
   - Use parameterized PDO queries for any PHP database changes; never interpolate user input into SQL strings.
   - Maintain English (`en`) and Tamil (`ta`) parity for any user-facing strings.
3. **Testing & Verification**:
   - Run `npm test` and `npm run build` before submitting changes.
   - Do not commit `.env` files, database binaries (`*.sqlite`), runtime caches, or real credentials.
4. **Pull Requests**: Clearly describe the motivation, technical changes, and how the change was verified.
