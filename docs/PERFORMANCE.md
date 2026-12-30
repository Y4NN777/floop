# Performance and resource budgets

A host app pays for the launcher even when nobody opens it. A reporter on a
slow phone pays for image decoding and retries. A team with years of reports
pays for inbox queries. Measure these paths separately.

## Pilot acceptance targets

These are proposed thresholds. The [specification](SPEC.md) owns existing
interaction targets. Record failures and timeouts alongside percentiles.

| Path | Proposed budget | Verification |
| --- | --- | --- |
| Host before interaction | At most 15 KB gzip including initial JS, CSS and imports. No image processor, Wasm runtime or polling. | Compare network and main-thread traces on the same page with and without the loader. Count cached and uncached visits separately. |
| First opening | At most 60 KB gzip additional UI code. Cold click to editable field p95 ≤ 1.5 s, warm p95 < 200 ms. | Include fetch, parse and initialization. Run 100 opens per condition. Label a failed offline first load explicitly. |
| Offline save | p95 ≤ 100 ms for 2 KiB text with 1,000 queued items. | Start at submit and end at local transaction completion. Exclude network waits. Verify recovery after reload. |
| Replay | At most 32 eligible records per selection batch. No full payload scan per send. | Count materialized rows, peak retained payloads and duplicate receipts during drain. |
| Attachments | Retain the current 5 blobs per scope and 10 MiB each as upper bounds. Process one preview at a time, capped at 2 megapixels. | Test quota denial, corrupted images, large dimensions and cancellation. Record peak process memory including decoded buffers. |
| Inbox | First 50 rows p95 ≤ 1 s. No unbounded list or per-row request. | Compare 1k, 10k and 100k rows per project, including duplicate timestamps and concurrent inserts. |
| Text submission | p95 ≤ 1 s to durable receipt and < 2 s from submit to visible inbox. | Instrument both endpoints independently. Use one test clock for the end-to-end span. Do not add percentiles. |

Use a named physical Android device and a desktop reference. Record model,
OS, browser, build, region, network and cache state. For a repeatable stress
profile use 1.6 Mbps down, 750 kbps up and 150 ms RTT. Also test offline and
reconnect. Compare against the same fixture without the widget. Report p50,
p95, failures, sample sizes and peak memory deltas. Keep real field metrics
separate from synthetic results.

## Current baseline and blind spots

The current web build checks the entry file against 420,000 raw bytes and
requires at least seven dynamic entries. It does not measure total downloaded
bytes, CPU time or the proposed widget. Existing service objectives include
p75 LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. These are definitions, not
observed results. See [bundle check](../scripts/check-web-bundle-budget.mjs)
and [service objectives](../packages/domain/src/slo.ts).

### Replay cost experiment

```mermaid
flowchart TD
    A[Run one replay attempt] --> B[Read scope to recover stale claims]
    B --> C[Read scope again and sort by sequence]
    C --> D{Eligible operation?}
    D -->|No| E[Wait or report a conflict]
    D -->|Yes and online| F[Send one report]
    D -->|Offline| G[Keep queued]
    F -->|Accepted| H[Remove one record]
    H -. Next call in the experiment .-> A
```

[OfflineStore](../apps/web/src/OfflineStore.ts) loads all operations in one
scope for recovery, then reads and sorts them again for selection.
[OfflineReplay](../apps/web/src/OfflineReplay.ts) builds a pending ID set and
sends at most one operation per call. Enqueue also lists the scope to assign
its next sequence number.

At revision 06382ed, a Node 24.22.3 experiment invoked the real replay
scheduler with an in-memory store. To reproduce, seed n independent queued
operations in one scope. Count the remaining records once for each recovery
and list call, always report connectivity, accept every send and remove
its record. Repeat until empty. Exclude enqueue and single-record lookups.

| Starting reports | Successful sends | Modeled records read by the two scans |
| ---: | ---: | ---: |
| 10 | 10 | 110 |
| 100 | 100 | 10,100 |
| 1,000 | 1,000 | 1,001,000 |

Two scans of each shrinking queue give n(n+1) records, quadratic work even
before sorting. This models repeated calls, not a measurement of IndexedDB,
browser latency or how often real users have large queues. Confirm queue
sizes and profile a real device before changing the storage schema.

## Algorithm choices to test

Let n be records in scope, b the batch limit, k the page size and p decoded
pixels. Assume bounded record sizes and indexed seeks. These are design
estimates. Validate the actual query plan and storage implementation.

| Operation | Time and space model | Proposed implementation |
| --- | --- | --- |
| Enqueue | Today reads n records and sorts them. Target a logarithmic index lookup and constant extra records. | Allocate sequence and insert atomically per scope. Test two tabs writing concurrently. |
| Replay selection | Today at least linear reads and linear record memory per attempt. Target O(log n + b) selection, O(b) transient records. | Index ready work by scope and sequence. Index stale claims, retry deadlines and conflicts separately. Maintain dependency readiness on completion, accounting for each dependency edge. Preserve original ordering among eligible items and scope-wide conflict handling. |
| Inbox page | Target O(log n + k) index traversal and O(k) response memory for a matching index. | Seek by project, creation time and unique ID. Match indexes to actual filters. Check PostgreSQL EXPLAIN ANALYZE with buffers on test data. Include visibility and filtering costs. |
| Preview | O(p) processing and about 4p bytes for one RGBA buffer. | A 12 MP image needs about 46 MiB per full buffer. Check dimensions before decoding, downsample where supported, release buffers and handle a decoder that allocates full resolution. |

Persist blobs once, reference them from metadata and delete abandoned copies
under an explicit retention rule. Five 10 MiB blobs can consume 50 MiB in
one scope before metadata. Browser quotas span the origin, so check available
space and handle failed writes without evicting unsent reports.

## When WebAssembly is worth testing

The [TypeScript compiler](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)
emits JavaScript. [AssemblyScript](https://www.assemblyscript.org/concepts.html)
compiles a TypeScript-like language with different type and runtime constraints
to [WebAssembly](https://developer.mozilla.org/en-US/docs/WebAssembly/Guides/Concepts).
Keep DOM, IndexedDB, networking and SQL orchestration in TypeScript. Compiling
a repeated scan does not change the number of records fetched.

If profiling finds image processing dominates, compare the browser's native
resize path, a JavaScript worker and a lazy Wasm implementation in a worker.
Use identical images, dimensions and quality. Count download, initialization,
data copies, compute, encoding, peak memory and interaction delay. Workers
move work off the main thread but may increase total time or memory.

Proposed adoption rule: require a repeatable 20% reduction in end-to-end p95
for the measured task on the reference phone, equivalent output, no increase
in peak memory and no regression to ordinary text entry. Keep a native fallback.
No Wasm speedup has been measured.
