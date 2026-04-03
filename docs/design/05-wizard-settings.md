# 创建向导 Step 2 — 广告设置

## 页面概述
用户配置广告场景、时长、画幅和风格调性。

## v0 Prompt

```
Create a dark-themed wizard step 2 page for "VideoPro" — configuring ad settings.

Design system: Background #09090B, surface #18181B, borders #3F3F46, primary indigo-500 (#6366F1), violet-500 (#8B5CF6). Text: white #FAFAFA, secondary #A1A1AA. Font: Inter. Cards 12px radius, buttons 8px radius.

**Layout:** Same sidebar (240px) + wizard progress bar at top (Step 2 "Settings" now active in indigo, Step 1 completed with emerald checkmark).

**Main content (max-width 960px, centered):**

Title: "Ad Settings" (24px bold) + subtitle "Configure your video ad specifications" (zinc-400)

**Section 1: Ad Scene**
- Label: "Ad Scene" (16px, zinc-300, bold)
- Single selection card group (horizontal row):
  - Card "Elevator Ad" — SELECTED state: indigo border, indigo/10 background, with checkmark icon top-right
    - Icon: elevator/building icon (32px)
    - "Elevator Ad" title
    - "Best for: brand awareness, product launch" subtitle in zinc-500
  - Card "Social Feed" — LOCKED/COMING SOON state: zinc-800 bg, opacity 60%, with a lock icon and "Coming Soon" badge
  - Card "Pre-roll" — LOCKED state same treatment
- Each card: 180px wide, 12px radius, padding 16px, vertical layout

**Section 2: Duration (side by side with Aspect Ratio)**
Two columns, equal width:

Left column — "Duration":
- Two toggle cards (horizontal):
  - "15s" — selected (indigo border, indigo/10 bg) with subtitle "Standard elevator ad"
  - "30s" — unselected (zinc-800 border) with subtitle "Extended version"

Right column — "Aspect Ratio":
- Two toggle cards with visual preview:
  - "9:16 Portrait" — selected — shows a small vertical rectangle outline (like a phone)
  - "16:9 Landscape" — unselected — shows a horizontal rectangle outline
  - Below each: "Elevator screens" / "Large displays" in zinc-500

**Section 3: Style & Tone**
- Label: "Style & Tone" + subtitle "Choose the visual and emotional direction for your ad"
- 4 cards in a 2x2 grid, each card (min-width 200px, 12px radius):
  - **"Premium"** — selected state (indigo border, indigo/10 bg):
    - Abstract luxury-feel gradient thumbnail (gold/dark)
    - Title: "Premium"
    - Description: "High-end, clean, sophisticated" in zinc-400
  - **"Warm & Friendly"** — unselected (zinc-800 border):
    - Warm-toned thumbnail
    - "Warm & Friendly"
    - "Approachable, lifestyle, emotional"
  - **"High Impact"** — unselected:
    - Bold/energetic thumbnail
    - "High Impact"
    - "Strong visuals, fast-paced, promotional"
  - **"Tech & Modern"** — unselected:
    - Cool-blue tech thumbnail
    - "Tech & Modern"
    - "Futuristic, data-driven, professional"
  - Each card has a radio-like circle indicator (top-left) that fills with indigo when selected

**Bottom action bar (sticky, 72px):**
- Left: "← Back" ghost button
- Right: "Next: Character →" primary indigo button

Desktop only, 1280px width.
```
