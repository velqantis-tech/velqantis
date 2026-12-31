# Git & Deployment Rules
# Location: .roo/rules/06-GIT-AND-DEPLOYMENT-RULES.md
# Applies to: EVERY session that commits, pushes or deploys
# Priority: NON-NEGOTIABLE

---

## 1. Repository & Deployment

| Field | Value |
|---|---|
| **Repo** | `https://github.com/jamsheedkhalid994/special-hope` |
| **Deploy** | `https://vercel.com/kavyfin-apps-projects/special-hope` |
| **Plan** | Vercel Hobby · private repo |

---

## 2. Git Identity — set before the first commit of every session

```bash
git config user.name "jamsheedkhalid994"
git config user.email "kavyfinapp@gmail.com"
```

---

## 3. Commit Author Rules (NON-NEGOTIABLE)

1. Every commit must have author **and** committer = `jamsheedkhalid994 / kavyfinapp@gmail.com`.
2. **Never** add `Co-Authored-By`, `Claude-Session`,`Zoocode`, `Generated with Claude Code`, or any other Claude/AI attribution to commit messages or pull requests.

---

## 4. Vercel Deployment Constraint

- Vercel is on the **Hobby plan with a private repo**.
- A commit authored by **any other identity** is **blocked from deploying**.
- If a deploy does not start (or is blocked), check the commit author first and re-commit with the correct identity.

---

## 5. Post-Push Verification (always)

1. `git push -u origin main`.
2. Confirm the commit pushed is authored by `jamsheedkhalid994 / kavyfinapp@gmail.com`.
3. Check the **Vercel dashboard** that the deployment started and is not blocked.
4. If blocked: fix the author and re-push.

---

## 6. Credential Caching (avoid repeated login)

- **Recommended (secure):** Git Credential Manager caches the Personal Access Token after the first login.
  ```bash
  git config --global credential.helper manager
  ```
- **Simpler, less secure:** store credentials in plaintext.
  ```bash
  git config --global credential.helper store
  ```
- You still authenticate the **first** push; afterwards Git reuses the cached token.
