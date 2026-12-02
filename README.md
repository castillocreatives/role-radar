# Role Radar

A daily-scanned job and side-work tracker. Roles are scored for appeal, match, response odds and logistics, ranked by priority, and approved roles are queued for a daily run that tailors application materials.

The app is a single self-contained page (`index.html`) built to run as a Claude artifact; it reads and writes its data through the artifact runtime's `db` capability (`window.claude.use("db")`).
