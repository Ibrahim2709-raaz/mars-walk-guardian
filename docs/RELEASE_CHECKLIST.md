# v1 Release Checklist

## Source and scope

- [ ] `main` contains only reviewed release changes.
- [ ] Application and API versions match `package.json`.
- [ ] Measured, derived, assumed and simulated inputs are labeled accurately.
- [ ] Global bookmarks remain visualization-only outside the verified crop.

## Verification

- [ ] `npm ci`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] `npm audit --audit-level=high`
- [ ] `python -m unittest discover -s backend/tests -v`
- [ ] `npm run smoke:live` after deployment

## Human review

- [ ] Nominal cyan route loads from a fresh browser session.
- [ ] Emergency red route visibly avoids the simulated blockage.
- [ ] Reset restores the nominal mission.
- [ ] Tactical map, rover replay, globe and surface views load.
- [ ] Desktop and phone layouts remain usable at 100% browser zoom.
- [ ] Regional bookmarks display the visualization-only warning.

## Release

- [ ] Update `CHANGELOG.md`.
- [ ] Push the verified commit to `main`.
- [ ] Confirm both CI and GitHub Pages workflows pass.
- [ ] Confirm Render `/health` and `/ready` return HTTP 200.
- [ ] Create tag `v1.0.0` only after the deployed smoke test passes.
- [ ] Create the GitHub release from the tag and include limitations.

## Deferred decision

Choose and add an open-source license only after the project owner confirms the intended reuse permissions.
