# 导出页

## 页面概述
视频导出设置和下载页面，支持多格式导出和附带物料下载。

## v0 Prompt

```
Create a dark-themed video export page for "VideoPro" — export settings and download for the generated TVC ad.

Design system: Background #09090B, surface #18181B, borders #3F3F46, primary indigo-500 (#6366F1), violet-500 (#8B5CF6), emerald-500 (#10B981). Text: white #FAFAFA, secondary #A1A1AA. Font: Inter. Cards 12px radius, buttons 8px radius.

**Layout:** Same sidebar as dashboard (240px). Main content.

**Main content (max-width 960px, centered):**

Title: "Export Video" (24px bold) + project name subtitle "XX Brightening Serum — Elevator Ad 15s" (zinc-400)

**Two-column layout:**

**Left column (55%) — Video Preview:**
- Video player card (#18181B, 12px radius):
  - 9:16 video player (large, dominant, showing the final composed video)
  - Standard playback controls below (play/pause, progress bar, time, volume, fullscreen)
- Below player: Quick stats row in zinc-400 small text:
  - "5 shots" • "15.0s" • "9:16" • "1080p"

**Right column (45%) — Export Settings:**

**Card 1: Video Export (#18181B, 12px radius, padding 24px)**
- Section title: "Video Settings"
- "Resolution" — radio group:
  - "1080p (1080x1920)" — selected (indigo radio dot)
  - "4K (2160x3840)" — disabled with "Pro Plan" badge (violet/10 bg, violet text, small)
- "Format" — dropdown: "MP4 (H.264)" (only option for MVP)
- "Quality" — slider from "Smaller File" to "Best Quality", defaulting to ~80%
- Estimated file size: "~24 MB" in zinc-400
- **"Export Video" button** (full width, indigo-to-violet gradient, 44px height, with download icon)

**Card 2: Additional Assets (#18181B, 12px radius, padding 24px, margin-top 16px)**
- Section title: "Additional Downloads"
- List of downloadable items, each row:
  - Checkbox (indigo when checked) + File icon + Name + Size + Download button (ghost, small)
  - Items:
    1. ☑ "Storyboard Script (PDF)" — 0.5 MB — download icon
    2. ☑ "Video Cover Frame (PNG)" — 1.2 MB — download icon
    3. ☑ "All Shot Stills (PNG, 5 files)" — 4.8 MB — download icon
    4. ☐ "Character Asset Pack (PNG)" — 3.2 MB — download icon
    5. ☐ "Product Assets (PNG)" — 2.1 MB — download icon
- "Download Selected" button (secondary, zinc-800 bg) at bottom of card

---

**Export Progress state (shown when export is in progress):**
- The "Export Video" button transforms into a progress bar:
  - Full width, indigo bg, showing percentage fill
  - "Rendering... 67%" text centered on the bar
  - Estimated time: "~30s remaining" below
- All settings become read-only/grayed during export

**Export Complete state:**
- Success banner (emerald/10 bg, emerald border-left, 12px radius):
  - Checkmark icon + "Video exported successfully!" bold
  - File details: "video-xx-serum-elevator-15s.mp4 • 24.3 MB"
- Button changes to: "Download Video" (emerald bg, white text, with download icon)
- Below: "Export Another Version" ghost button + "Back to Dashboard" link

Desktop only, 1280px.
```
