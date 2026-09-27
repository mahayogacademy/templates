---
name: Generated hero image framing
description: Aspect ratio of generated or edited images is not guaranteed by a wide prompt
---

Generated and edited photographs may return a square image even when the prompt asks for a wide landscape composition.

**Why:** A Gurukul hero image edit and a separate high-quality generation both returned 1024×1024 output despite asking for a wide hero. The latter was usable only after checking how the existing image container cropped it on desktop and mobile.

**How to apply:** Inspect dimensions before referencing a generated hero asset, then preview its actual object-cover crop at both desktop and mobile sizes. Do not assume the prompt controlled aspect ratio.