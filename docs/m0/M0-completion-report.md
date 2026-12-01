# ELCSA Milestone 0 — Completion Report (for client sign-off)

Baseline: `Shanashirt/ELCSA-web_app` @ `b4a31f8015d6044a4056699483b480b31cd7fdfe` (uploaded archive verified byte-identical to this commit). Original repository untouched.

## What was converted
- Framework: Next.js 16 → TanStack Start v1. All 20 baseline pages mapped 1:1 (`docs/m0/route-inventory.json`, with source file hashes).
- Page markup, copy, classes and the liquid-glass stylesheet copied verbatim; `next/link` replaced by a compatibility link; `<style jsx>` replaced by a plain `<style>` (same CSS).
- Logo, branding images and favicon copied byte-identical (`docs/m0/asset-verification.json`).
- Member navigation: same 8 items, desktop bar and mobile drawer.
- Rewritten pieces: route wrappers (`src/routes/*`), link shim, page-title metadata, server-function boundaries replacing Next server actions (`src/lib/legacy.functions.ts`).

## Database (pending dependency — no migrations performed)
- Lovable Cloud is connected but **no tables, migrations or records were created**.
- Original SQLite file still unrecovered. No member/production records invented.
- Because the original actions write to SQLite, registration, admin approval, activation and sign-in **fail safely** with an explicit "pending recovery" message and never report false success. Original SQL and action source kept for reference in `docs/m0/baseline-source/`.

## Verification evidence
- Automated tests: route inventory (20 routes + 8 nav items) and baseline business rules (hierarchy, scope filtering, allowed requested roles, 8-char password, 24-hour single-use activation) — all passing.
- Browser: 20 pages × desktop (1280) and mobile (393) = 40 loads, all HTTP 200, no runtime errors, no horizontal overflow; mobile menu opens and navigates.
- Visual: 14 content pages compared with the original source rendered directly; worst case 0.83% of pixels differ (/, mobile), caused by the reference harness's character encoding of the "→" glyph, not the converted app.
- Build and typecheck: clean.

## Not verifiable by Lovable in this milestone
- End-to-end registration → approval → activation → sign-in (blocked on database recovery and a schema migration, which M0 forbids).
- GitHub `elcsa-platform` connection: the agent cannot see Git settings. Commits are pushed by the platform after this turn; please confirm in Project Settings → Git.

## Pre-existing baseline defects preserved (not fixed in M0)
Unprotected admin/member pages; hard-coded admin scope; `/contact` and `/worship` links with no page; mojibake "â†" on the admin back link; member pages show "organisation could not be found" without a session; in-memory sessions.
