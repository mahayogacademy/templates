---
name: Direct artifact builds
description: Environment difference between managed previews and one-off Vite builds
---

**Rule:** Supply both `PORT` and `BASE_PATH` explicitly when running a direct Mahayog Academy Vite build from the shell. Derive the base path from the artifact's current preview path.

**Why:** Managed web workflows provide these variables, but a one-off shell command does not. Without either variable, the config rejects the build before checking application code, which can look like a regression from unrelated edits.

**How to apply:** Use explicit environment assignments for one-off build verification instead of assuming that a working preview means the shell has the same environment.