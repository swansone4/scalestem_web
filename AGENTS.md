# Security first: required reading for every change

This repository is public, and it publishes scalestem.com, the front door for students (most of them minors) and
their families. Every change, by a person or an AI agent, follows these rules:

- **Nothing secret, ever.** No keys, tokens, passwords, private emails, student data or internal URLs in any file or
  commit. The history is public forever. If something slips in, rotating it is the fix; deleting the file is not.
- **The site is static** (`public/`). Forms and sign-ups go to `https://app.scalestem.com` (for example `/register`),
  never to a third-party form service or a script that collects data here.
- **No new third-party scripts, fonts or embeds** without a clear reason. Load them over HTTPS from the vendor's
  own host, pinned to a version, with Subresource Integrity (`integrity=`, `crossorigin`) where the vendor
  supports it. No analytics or trackers without the owner's decision.
- **Links:** `rel="noopener noreferrer"` on `target="_blank"`. Use `https://` only.
- **GitHub Actions stay pinned to commit SHAs**, with the version in a comment. Dependabot proposes updates;
  check the release notes before merging. Workflows keep least-privilege `permissions:`.
- The app's own rules (database, server code, emails, the code runner) are in the private app repository at
  `docs/security-guidelines.md`. Read them before touching anything that talks to the app.
