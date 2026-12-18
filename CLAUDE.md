# goals.zone-fe

The public site at goals.zone: React 19 + Vite 7, reading the Go API (`go_als.zone`, served at
`gogz.meneses.pt/api`). How to develop and the env variables are in `README.md`.

## Deploys: pushing to master *is* deploying

`.github/workflows/deploy.yml` SSHes into the meneses-pt server on every push to `master` and
runs `build-fe.sh` (versioned here as `deploy/root/build-fe.sh`; change it here, never only in
`/root`). Pull requests run the type check and production build (`.github/workflows/check.yml`).
Run `npm run typecheck` and `npm run build` before pushing, and don't deploy in the server's busy
windows (UTC 03:30-03:35, 04:00, 05:45, 06:25-06:50).

Every GitHub action is pinned by commit SHA with its version in a trailing comment. When you bump
one, update the SHA and the comment together.

## Dependabot: few PRs, few emails

`.github/dependabot.yml` (since 2026-12-18; the same policy goes to every meneses-pt repo):

- npm once a month, GitHub Actions once a quarter; each ecosystem in one grouped PR (npm: minor
  and patch), with `open-pull-requests-limit: 1`.
- Majors are ignored in every ecosystem and planned by hand.
- Security updates are grouped as well (`applies-to: security-updates`, one PR per ecosystem).
  They don't wait for the schedule and `ignore: update-types` does not filter them.

Merging a Dependabot PR is a deploy (it lands on `master`). Keep the groups and the limit when
editing this file; don't add per-dependency PRs back.
