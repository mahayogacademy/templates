---
name: CMYK photo previews
description: Uploaded CMYK JPEGs can appear partly gray in one preview even when the photo data is intact.
---

Before cropping an uploaded photo to remove what looks like a flat gray region, render an sRGB conversion and inspect it. If the gray region disappears, use an sRGB web copy rather than discarding part of the image.

**Why:** A CMYK JPEG appeared to have a broad gray lower band in the attachment preview, but its sRGB rendering contained the complete scene.

**How to apply:** When an uploaded JPEG looks corrupted or partly blank, inspect its color space and compare an sRGB rendering before editing composition or cropping.