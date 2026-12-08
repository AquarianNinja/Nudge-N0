# Checkpoints and interdiff

Checkpoint = `{repo, pr, headSha, baseSha, files: {path → blobSha}, createdAt}`. Saved automatically when every file is marked Viewed, or with a manual button.

Since the checkpoint, classify each file as new, changed, unchanged, removed, or likely-rebase-only (same blob, base moved). Diff text for changed files is computed locally from blobs (line diff, Myers) on demand.

Force-push detection: timeline `head_ref_force_pushed` events.
