# 预览编辑器

## 页面概述
视频预览编辑器，包含时间线、分镜头编辑、文案修改和重新生成功能。

## v0 Prompt

```
Create a dark-themed video preview editor page for "VideoPro" — a professional video editing interface for AI-generated TVC ads.

Design system: Background #09090B, surface #18181B, elevated #27272A, borders #3F3F46, primary indigo-500 (#6366F1), violet-500 (#8B5CF6), emerald-500 (#10B981). Text: white #FAFAFA, secondary #A1A1AA. Font: Inter. Cards 12px radius, buttons 8px radius.

**Layout:** This page uses a FULL editor layout (NO sidebar — sidebar is collapsed/hidden to maximize workspace). Top toolbar instead.

**Top toolbar (64px height, #18181B, border-bottom zinc-800):**
- Left: Back arrow icon + "XX Brightening Serum — Elevator Ad" project name (truncated)
- Center: Playback controls — |◀ (prev shot) | ▶ PLAY button (indigo, rounded circle 40px) | ▶| (next shot) | Timestamp "00:03.2 / 00:15.0"
- Right: "Export" button (indigo gradient) + "..." more menu

**Three-panel layout below toolbar:**

**Left panel (280px, #18181B, scrollable) — Shot List:**
- Panel header: "Shots" label + "5 shots • 15s total"
- Vertical list of shot cards (one per shot, 8px gap):

  Each shot card (zinc-900 bg, 8px radius, padding 12px):
  - Top row: "Shot 1" badge (indigo/10 bg, small) + "3s" duration tag (zinc-700 bg) + "Close-up" type tag
  - Thumbnail: 16:9 preview image (full width of card, 8px radius, ~100px height)
  - Below thumbnail: Voiceover text preview (zinc-400, 12px, 2 lines max, truncated)
  - Bottom row of action icons (16px, zinc-500, hover zinc-300):
    - Refresh icon (regenerate this shot)
    - Edit/pencil icon (edit prompt)
    - Trash icon (delete shot)

  - SELECTED shot card: indigo-left-border (3px), slightly elevated bg (#27272A)
  - Show 5 shot cards. Shot 3 is selected.

  At bottom: "+ Add Shot" ghost button

**Center panel (flexible width, main area) — Video Preview:**
- Large video player (9:16 aspect ratio, centered, max height ~calc(100vh - 64px - 120px)):
  - Black background with the current shot's video frame
  - Subtle indigo border/glow when playing
  - Large play button overlay (translucent) when paused
- Below player: Shot info bar:
  - "Shot 3 of 5" | "Medium Shot" | "5.0s"

**Right panel (320px, #18181B, scrollable) — Shot Properties:**
- Panel header: "Shot Details" + shot number

- **Section: Visual**
  - "Shot Type" — dropdown: Close-up / Medium / Wide / Product / Transition
  - "Duration" — number input with +/- buttons, showing "5.0s"
  - "Camera Prompt" — textarea (zinc-900 bg, 100px height) showing the image/video generation prompt
  - "Regenerate Shot" button (full width, indigo outline, with refresh icon)

- **Section: Audio**
  - "Voiceover" — textarea with the narration text, editable
  - "Regenerate Voice" small button (ghost)
  - "Background Music" — dropdown showing "Uplifting Corporate" with preview play button

- **Section: Transition**
  - "Transition In" — dropdown: Cut / Dissolve / Slide / Zoom
  - Visual mini-preview of the transition (tiny animation representation)

**Bottom timeline (120px height, #18181B, border-top zinc-800, FULL WIDTH):**
- Time ruler at top (tick marks every second, numbers every 5 seconds)
- Shot segments on the timeline:
  - Each shot is a colored block (indigo-500/30 bg, indigo border):
    - Shot label inside: "S1" "S2" etc.
    - Width proportional to duration
    - Gaps between shots show transition type as small icons
  - Selected shot (S3) has brighter indigo bg and a highlight outline
  - Playhead: thin vertical red/indigo line with a triangle handle at top
- Below timeline: Overall time "15.0s" + "Loop" toggle + "Mute" toggle

Desktop only, full viewport width (no max-width constraint).
```
