# Contributing

## Development workflow

1. Create a feature branch from `main`.
2. Keep routing claims within verified dataset coverage.
3. Label new values as measured, derived, assumed or simulated.
4. Add or update tests for behavior changes.
5. Run the complete verification commands before opening a pull request.

```powershell
npm ci
npm run verify
npm audit --audit-level=high
python -m unittest discover -s backend\tests -v
```

## Pull requests

Describe:

- The user-visible outcome.
- Dataset and provenance implications.
- Assumptions or simulated values introduced.
- Verification performed.
- Screenshots for interface changes.

Do not introduce planet-wide feasibility claims, unlabeled fictional data, wildcard CORS or unauthenticated debug endpoints.
