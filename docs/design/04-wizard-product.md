# 创建向导 Step 1 — 上传产品图

## 页面概述
用户上传产品照片，AI 自动识别分析产品信息，用户确认或修正。

## v0 Prompt

```
Create a dark-themed wizard step 1 page for "VideoPro" — uploading and analyzing a product photo.

Design system: Background #09090B, surface #18181B, borders #3F3F46, primary indigo-500 (#6366F1), secondary violet-500 (#8B5CF6). Text: white #FAFAFA, secondary #A1A1AA. Font: Inter. Cards 12px radius, buttons 8px radius, inputs 8px radius.

**Layout:**

Same sidebar as dashboard (240px, left). Main content area:

**Top: Wizard progress bar**
- Full width horizontal stepper with 5 steps connected by lines:
  - Step 1: "Product" — ACTIVE (indigo circle with checkmark or number, indigo text)
  - Step 2: "Settings" — upcoming (zinc-700 circle, zinc-500 text)
  - Step 3: "Character" — upcoming
  - Step 4: "Branding" — upcoming
  - Step 5: "Confirm" — upcoming
- Active step has indigo filled circle, completed steps have emerald checkmark, upcoming steps are zinc-700 outlined circles
- Lines between steps: completed = indigo, upcoming = zinc-700

**Main content (max-width 960px, centered):**

Page title: "Upload Your Product" (24px, bold) + subtitle "Upload 1-5 product photos. Don't worry about quality — even phone snapshots work." (zinc-400)

**Upload area (large, prominent):**
- Dashed border card (zinc-700 dashed border, #18181B background, 12px radius)
- Center: Upload cloud icon (48px, zinc-500)
- "Drag & drop your product photos here" (16px, zinc-300)
- "or" divider text (zinc-500)
- "Browse Files" button (indigo-500, 36px height)
- "Supports JPG, PNG, WEBP • Max 10MB each" (12px, zinc-500)
- The upload area is tall (~240px)

**After upload — show uploaded images:**
- Row of image thumbnails (120x120, 8px radius, object-cover)
- Each thumbnail has: hover overlay with trash icon for removal, a small "1/5" counter
- "Add more" button (ghost, plus icon) at the end of the row

**AI Analysis section (appears after upload with a typing/loading animation):**
- Section title: "AI Analysis" with a sparkle icon and an indigo-to-violet gradient badge "Analyzing..."
- When complete, show a card (#18181B, 12px radius, padding 24px) with:
  - Row 1: "Product Category" — editable dropdown showing "Skincare / Serum" with a small pencil icon
  - Row 2: "Product Name" — editable text input pre-filled with AI-detected name, e.g. "XX Brightening Serum"
  - Row 3: "Key Selling Points" — 3-4 editable tag pills (indigo/10 bg, indigo text, with X to remove):
    - "Niacinamide + Vitamin C"
    - "28-Day Visible Brightening"
    - "Dermatologist Tested"
    - "+ Add point" ghost tag
  - Row 4: "Target Audience" — editable text: "Women 25-35, concerned about dull skin"
  - Each row has a subtle pencil/edit icon indicating it's editable
  - A small info text: "AI-detected information. Click any field to edit." in zinc-500

**Bottom action bar (sticky at bottom, 72px height, border-top zinc-800):**
- Left: "Back" ghost button (disabled on step 1, zinc-600)
- Right: "Next: Ad Settings →" primary button (indigo-500)

Desktop only, 1280px total width.
```
