---
"stylus-loader": patch
---

Track the paths Stylus tried before the file it imported as missing dependencies, so adding a file that shadows an import invalidates the persistent cache and triggers a watch rebuild.
