---
"stylus-loader": patch
---

Map Windows extended-length UNC paths (`\\?\UNC\server\share`) to `\\server\share` instead of a path relative to the current directory, so imports and dependencies on network shares resolve correctly.
