# GitHub data

Endpoints (verify each in `docs/api.md` first): pulls get, files, reviews, review comments; issues get, comments, timeline; compare; git trees and blobs; check runs; contents (`CONTRIBUTING.md`, `CODEOWNERS`); GraphQL `reviewThreads` (`isResolved`) only if verified.

Client: service worker only; ETag cache in IndexedDB; coalesce identical in-flight requests; concurrency cap of 4; honor `x-ratelimit-*` and `retry-after`; back off on secondary limits; unauthenticated mode for public repositories (60 requests per hour) with a clear message.

Pagination: follow `Link` headers; cap pull-request files at 3,000 with a warning.
