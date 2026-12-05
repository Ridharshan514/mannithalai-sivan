## Summary

<!-- Briefly describe what this Pull Request changes and why. -->

## Related Issue

Closes #<!-- issue number -->

## Type of Change

- [ ] Bug fix (non-breaking change that fixes an issue)
- [ ] Feature / enhancement (non-breaking change that adds functionality)
- [ ] Performance improvement
- [ ] Security fix
- [ ] Documentation / workflow update

## Changes Made

- <!-- Key change 1 -->
- <!-- Key change 2 -->

## Verification

- [ ] `npm run lint` passes without errors
- [ ] `npm test` passes
- [ ] `npm run build` succeeds cleanly
- [ ] Manually verified affected pages / endpoints

## Code Review Checklist

- [ ] **Correctness & Bilingual Parity**: English (`en`) and Tamil (`ta`) strings remain consistent; graceful fallback if `/api/site-data.php` is unavailable.
- [ ] **Security**: No hardcoded credentials, admin slugs, or personal data; all PHP database queries use PDO prepared statements; state-changing admin actions validate CSRF tokens.
- [ ] **Performance**: No unnecessary bundle size regressions; media/3D assets remain optimized.
- [ ] **Maintainability**: Strict TypeScript types (no unnecessary `any`), clean modular changes, no unrelated edits.
