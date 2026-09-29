---
name: Browser country names
description: Browser and Node locale-data differences in translated country selection
---

**Rule:** Do not rely on the browser's `Intl.DisplayNames` alone for Nepali country labels or search. Use bundled localized names for visitor-facing choices, while keeping submitted country values stable.

**Why:** Node's full ICU returned Nepali region names, but the preview browser returned English names for the same locale. A generated-data check in Node therefore passed while the real Nepali country search remained unusable.

**How to apply:** When adding locale-sensitive UI derived from `Intl` data, check actual browser support for each language, especially Nepali. Keep key-parity validation on bundled names when relying on static data.