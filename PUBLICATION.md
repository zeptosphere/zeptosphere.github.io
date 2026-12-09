# Publication and rollback

Nothing in this file has been executed. No repository exists, no Pages site is enabled, and no DNS
record has been touched. These are the steps that would follow the owner's explicit approval, in
the order they must happen.

## What is ready

| Item | State |
|---|---|
| Local project | `~/dev/activepec/website`, git repository initialised, first commit made |
| Preview build | `npm run build` → `dist/`, 25 HTML pages (23 routes + `/search/` + 404) |
| Release gate | `scripts/release-check.mjs`; `release-manifest.json` has `approved: false` |
| CI workflow | `.github/workflows/ci.yml` — builds and tests on PRs, deploys nothing |
| Deploy workflow | `.github/workflows/deploy.yml` — `workflow_dispatch` only, protected environment, refuses without a matching approval |
| GitHub credential | fine-grained token on this machine, scoped to `ActivePEC` only (see below) |

## Before a release can be built

1. Approve the content: every route in `ROUTES.json`, the new connective copy listed in
   `DEVIATIONS.md` §11, and the technical sources.
2. Decide licensing, and the contribution channels the Participate page may name.
3. Set `release-manifest.json`: `approved: true`, `approvedBy`, `approvedAt`, `approvedCommit`
   (the exact SHA), and `routes` — the allowlist of routes that may appear in the release.
4. Commit that change. The gate compares `approvedCommit` with `HEAD` and refuses on any mismatch,
   so the approval is for one commit, not for a general idea of "the site".

## To create the repository (not done)

```bash
cd ~/dev/activepec/website
# private first, public only if you decide the source should be public
git remote add origin git@github.com:skystrategy/ActivePEC.git
git push -u origin main
```

The token on this machine is a fine-grained personal access token limited to the `ActivePEC`
repository with `Contents`, `Pull requests`, `Issues` read/write. It is in `~/.github-token`
(mode 600) and is never printed. For a push over HTTPS:

```bash
git -c credential.helper='!f() { echo username=x-access-token; echo "password=$(cat ~/.github-token)"; }; f' push -u origin main
```

A deploy key (`~/.ssh/github-read.pub`) is an alternative for read-only access from another machine.

## To enable Pages (not done)

1. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Create an environment named `github-pages` with **required reviewers** — this is what makes the
   deploy job wait for a human.
3. Run **Actions → Deploy to GitHub Pages → Run workflow**, typing the approved commit SHA. The job
   checks out that SHA, re-verifies the approval, builds with `RELEASE=1`, checks that no page still
   carries `noindex`, runs the tests, and only then uploads and deploys.
4. The published URL will be `https://skystrategy.github.io/ActivePEC/` unless a custom domain is
   configured. A project path means `SITE_BASE=/ActivePEC`; that build is tested (see the report).

## Custom domain (not done)

`activepec.org` **is not registered**: the .org registry answers *"Domain not found"*. Until it is
registered and the DNS is under your control, there is no domain to point anywhere, and no
certificate to issue.

When it is registered:

1. Confirm ownership at the registrar and that nobody else holds the name.
2. Add the Pages custom domain in repository settings; GitHub writes a `CNAME` file on the branch.
3. At the DNS provider create `A`/`AAAA` records for the apex to GitHub's published addresses, and
   `CNAME www → skystrategy.github.io`. **Do not remove or overwrite unrelated records.**
4. Wait for the certificate, then enable **Enforce HTTPS**.
5. Re-run the site tests against the live origin and check canonical URLs, `robots.txt` and the
   sitemap name `https://activepec.org/`.

## Rollback

The site is static and every release is a commit. To roll back:

1. **Fastest**: re-run the deploy workflow on the previous approved commit — the workflow takes the
   SHA as its input, and the previous commit still satisfies the gate if its manifest approved it.
2. **Or**: revert the offending commit on `main`, make a new approval entry for the revert commit,
   and deploy it.
3. Pages keeps the previous artifact until a new deployment succeeds, so a failed build leaves the
   previous site online.
4. For a domain-level rollback, point the DNS record back at the previous host; keep the old records
   written down before changing them.

## What must not happen

- No push to a public repository containing `content-source/` unless the owner approves the source
  being public — the package includes internal evidence and review documents.
- No deployment while `release-manifest.json` says `approved: false`.
- No DNS change without confirming the domain's ownership first.
