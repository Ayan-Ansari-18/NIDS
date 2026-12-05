---
trigger: always_on
description: Keep GitHub repository (origin/main) in sync after file edits.
---

# GitHub Auto-Sync Rule

After completing any verified code or documentation changes in `c:\Users\ayana\OneDrive\Desktop\NIDS`, stage, commit, and push the changes to `origin main` (using `MinGit` / `gh` on the user `PATH`) unless the user asks not to push or a verification check failed.
