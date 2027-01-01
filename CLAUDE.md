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

Patch and minor PRs merge themselves (`.github/workflows/dependabot-automerge.yml`; minors since
2027-01-01): when Check (type check and build; this repo has no tests) finishes green on a Dependabot
PR, the workflow checks that every update in it is a patch or a minor (from the commit's
`updated-dependencies` trailer), that every commit is Dependabot's, that every check on the head
commit passed, and that it is not inside a busy window; then it squash-merges and starts `deploy.yml`
with `workflow_dispatch`, because a merge made with the Actions token does not trigger `push`. Left
for a person: a major, a minor of a 0.x package (e.g. `react-spinners`), any release of the
`appleboy/*` actions (`HOLD_PACKAGES`: they only run at deploy), an update Dependabot gives
no type for (some security fixes), a PR someone pushed to, or a red check. One such update holds back
the whole grouped PR. Updates run at 10:00 Lisbon time, away from the busy windows.

Merging a Dependabot PR is a deploy (it lands on `master`). Keep the groups and the limit when
editing this file; don't add per-dependency PRs back.
