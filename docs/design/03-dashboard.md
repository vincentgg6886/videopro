# Dashboard (工作台)

## 页面概述
登录后首页，展示所有项目列表和使用量统计，快速创建新项目入口。

## v0 Prompt

```
Create a dark-themed dashboard page for "VideoPro" — an AI video ad generation platform.

Design system: Background #09090B, surface #18181B, elevated #27272A, borders #3F3F46, primary indigo-500 (#6366F1), secondary violet-500 (#8B5CF6). Text: white #FAFAFA, secondary #A1A1AA, muted #71717A. Font: Inter. Cards 12px radius, buttons 8px radius.

**Layout:**

Left sidebar (240px, #18181B background, fixed):
- Top: "VideoPro" logo with violet play-button icon (padding 24px)
- Nav items (vertical, 40px height each, 8px radius, full-width):
  - Dashboard (grid icon) — currently active (indigo-500/10 background, indigo text)
  - My Projects (folder icon)
  - Assets Library (image icon)
  - Settings (gear icon)
- Bottom of sidebar: User avatar circle (32px) + name + email truncated, with a chevron-down for dropdown
- Below user: Usage bar — "12 / 50 videos this month" with a thin indigo progress bar

Main content area (right of sidebar, padding 32px):

**Top bar:**
- Left: "Dashboard" page title (24px bold) + "Welcome back, [Name]" subtitle in zinc-400
- Right: "New Project" button (indigo gradient, with plus icon, 40px height)

**Stats row (4 cards in a row, equal width):**
Each card: #18181B background, 12px radius, padding 20px
1. "Total Projects" — large number "24" — small "+3 this week" in emerald-500
2. "Videos Generated" — "156" — "+12 this month"
3. "Credits Remaining" — "38" — progress ring icon
4. "Avg. Generation Time" — "4.2 min" — subtle down-arrow in emerald (improving)

**Projects section:**
- Section header row: Left "Recent Projects", Right: search input (240px, zinc-900 bg, magnifying glass icon) + view toggle (grid/list icons, zinc-700 bg, active one is indigo)

- **Grid view (3 columns):** Project cards, each containing:
  - Thumbnail image (16:9 ratio, rounded top corners) — showing a frame from the generated video
  - Below thumbnail: Status badge (top-right overlay on thumbnail):
    - Draft: zinc-700 bg, zinc-300 text
    - Generating: amber-500/10 bg, amber text, with animated pulse dot
    - Completed: emerald-500/10 bg, emerald text
    - Failed: red-500/10 bg, red text
  - Project name (16px, bold, white)
  - Product type tag (small, zinc-700 bg, zinc-300 text) like "Skincare" or "Beverage"
  - Bottom row: "15s • 9:16 • Elevator Ad" in zinc-500 small text + "2 hours ago" timestamp
  - On hover: subtle border glow (indigo/10), show a "..." menu button (top-right)

- Show 6 project cards with varied statuses (2 completed, 1 generating with pulse, 1 draft, 1 failed, 1 completed)

- Below grid: "Load more" ghost button centered, or pagination dots

**Empty state (show as a second variant):**
When no projects exist:
- Center of content area: A large illustration-style icon (film + magic wand)
- "No projects yet" heading
- "Create your first AI-generated video ad" subtext
- "Create Project" large indigo gradient button

Desktop only, 1280px total width. Sidebar always visible.
```
