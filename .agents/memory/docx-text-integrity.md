---
name: DOCX text integrity
description: Avoid false missing-text reports when verifying multiline Nepali document exports.
---

Validate exported text against reconstructed Word paragraphs and table cells, not just a joined list of XML text nodes.

**Why:** Word represents tabs and line breaks separately from text nodes. Joining text nodes can lose consecutive line breaks and falsely report missing FAQ answers or biographies even when the document contains the full text.

**How to apply:** When checking language-editor DOCX exports, reconstruct paragraph and cell text with a document reader, then compare against the original strings.