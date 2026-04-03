# AI 生成中心

## 页面概述
AI Agent 工作进度实时可视化，展示 4 个阶段的处理过程和中间产物。

## v0 Prompt

```
Create a dark-themed AI generation progress page for "VideoPro" — showing real-time AI pipeline progress for video ad creation.

Design system: Background #09090B, surface #18181B, borders #3F3F46, primary indigo-500 (#6366F1), violet-500 (#8B5CF6), emerald-500 (#10B981), amber-500 (#F59E0B). Text: white #FAFAFA, secondary #A1A1AA. Font: Inter. Cards 12px radius.

**Layout:** Same sidebar. Main content full width (minus sidebar).

**Top section:**
- Project title: "XX Brightening Serum — Elevator Ad 15s" (20px, bold)
- Status badge: "Generating..." with animated pulse dot (amber)
- Overall progress bar: thin horizontal bar (4px height, full width, zinc-800 bg, indigo gradient fill at ~60%)
- "Estimated: ~2 min remaining" text (zinc-400, right-aligned)

**Pipeline visualization (horizontal, 4 stages connected by lines):**

A horizontal pipeline with 4 stage nodes, each node is a rounded card:

Stage 1: "Product Analysis" — COMPLETED (emerald border, emerald checkmark icon)
  - Icon: magnifying glass
  - "Completed in 8s"

Stage 2: "Creative Script" — COMPLETED
  - Icon: script/document
  - "Completed in 15s"

Stage 3: "Asset Generation" — IN PROGRESS (indigo border, animated spinner)
  - Icon: image/wand
  - "Generating character and product assets..."
  - Mini progress: "3/5 assets complete"

Stage 4: "Post-Production" — PENDING (zinc-700 border, zinc-500 text)
  - Icon: film
  - "Waiting..."

Lines connecting stages: completed = indigo solid, in-progress = indigo animated dash, pending = zinc-700 dashed

**Main content below pipeline (two-column layout):**

**Left column (60% width) — Stage Details:**

Expandable/collapsible sections for each completed stage:

**Stage 1 result (collapsed, just header + summary):**
- "Product Analysis ✓" (emerald) — "Skincare Serum, 4 selling points identified"

**Stage 2 result (expanded):**
- "Creative Script ✓" — show the generated storyboard:
  - A vertical list of 5 shot cards, each card showing:
    - Shot number: "Shot 1" badge (indigo/10 bg)
    - Shot type: "Close-up" tag (zinc-700 bg)
    - Duration: "3s"
    - Description text (zinc-300): "Young woman examining her skin in the mirror, touching her face with concern..."
    - Voiceover text (zinc-400, italic): '"Dull skin holding you back?"'
  - All 5 shots listed vertically

**Stage 3 result (in progress, partial results showing):**
- "Character Generation" section:
  - 4 image slots in a row (front, 3/4, full front, full side)
  - First 2 slots have generated images (placeholder squares with gradient)
  - Last 2 slots show loading shimmer animation (zinc-800 to zinc-700 pulse)
- "Product Assets" section:
  - 3 image slots: "Original" (filled), "Cutout" (filled), "Enhanced" (loading shimmer)

**Right column (40% width) — Live Preview:**

A card with dark background:
- Title: "Preview" with an eye icon
- A video player area (9:16 aspect ratio within the card, black bg):
  - Shows a loading/assembly animation — like puzzle pieces coming together
  - Or shows the first completed shot playing on loop
  - A timeline bar below the video showing 5 segments (completed ones in indigo, pending in zinc-700)
- Below video: "Live preview updates as shots are generated" in zinc-500

**Bottom action bar:**
- Left: "Cancel Generation" ghost button (red-500 text) with warning that credits won't be refunded
- Center: Elapsed time counter "02:34 elapsed"
- Right: Button is disabled/grayed during generation: "Continue to Editor →" (becomes active when done, turning indigo)

Desktop only, 1280px.
```
