---
paths:
  - "data/**"
  - "poller/**"
---

# Data contract

Every Tier 1 game reads blobs shaped like this:

```json
{
  "generated_at": "2026-07-25T04:00:00Z",
  "source": "Eurostat HICP",
  "stale": false,
  "data": { }
}
```

- The poller writes a blob **only on a successful fetch**. Never overwrite good data with a failure — on a failed poll, leave the existing blob untouched and let the game's staleness handling take over.
- Always stamp `generated_at` in ISO 8601 UTC on every successful write.
- One poll per hour globally, regardless of traffic. Never make poll frequency depend on visitor count — per-user upstream calls during a viral spike is how you get rate-limited off a data source permanently.
- Cite the `source` field visibly in-game. Label projections as projections, never as current fact.
