# 创建向导 Step 3 — 人物设定

## 页面概述
用户设定广告中出现的人物形象，可选 AI 推荐或自定义描述。

## v0 Prompt

```
Create a dark-themed wizard step 3 page for "VideoPro" — character/person setup for video ad.

Design system: Background #09090B, surface #18181B, borders #3F3F46, primary indigo-500 (#6366F1), violet-500 (#8B5CF6). Text: white #FAFAFA, secondary #A1A1AA. Font: Inter. Cards 12px radius, buttons 8px radius.

**Layout:** Same sidebar + wizard progress bar (Step 3 "Character" active, Steps 1-2 completed with emerald checkmarks).

**Main content (max-width 960px, centered):**

Title: "Character Setup" (24px bold) + subtitle "Define the person who will appear in your ad. AI will generate a consistent character." (zinc-400)

**Tab/toggle selector (top, horizontal):**
Two options as a segmented control (zinc-800 bg, 8px radius, 40px height):
- "AI Recommend" — active (indigo bg, white text)
- "Custom Description" — inactive (zinc-400 text)

---

**[When "AI Recommend" is active]:**

- Subtitle: "Based on your product (Brightening Serum), we recommend these character profiles:" (zinc-400)

- 4 character cards in a 2x2 grid. Each card (zinc-900 bg, zinc-800 border, 12px radius):
  - Top: AI-generated portrait placeholder (square, 200px, rounded 8px, showing a professional headshot-style image of the character) — use gradient placeholder or abstract face silhouette
  - Below image:
    - Name/label: "Young Professional Female" (bold, white)
    - Details in zinc-400: "Age: 25-30 • Confident, natural beauty"
    - "Best for: Skincare targeting young women" in zinc-500 italic
  - Selection indicator: radio circle top-right, fills indigo when selected
  - Selected card: indigo border, indigo/10 bg

- Character variations shown:
  1. "Young Professional Female" — 25-30, modern, confident
  2. "Elegant Mature Woman" — 35-40, sophisticated, warm smile
  3. "Fresh College Student" — 20-24, energetic, youthful glow
  4. "Beauty Influencer" — 28-32, trendy, expressive

- Below the grid: "Regenerate Suggestions" ghost button with refresh icon

---

**[When "Custom Description" is active — show as secondary state]:**

- A large textarea (zinc-900 bg, zinc-700 border, 12px radius, 160px height):
  - Placeholder: "Describe the character you want in your ad. Example: A 28-year-old professional woman with shoulder-length black hair, warm smile, wearing a white blouse. She should look confident and approachable, like a friend recommending a product."
- Below textarea:
  - Quick tags row: clickable tag pills for common attributes:
    - Gender: "Female" "Male" (toggle)
    - Age range: "20s" "30s" "40s" "50s"
    - Style: "Professional" "Casual" "Sporty" "Elegant"
  - Tags are zinc-800 bg, zinc-300 text. Selected: indigo/10 bg, indigo text.

- "Generate Character Preview" button (indigo, full width of the text area)

---

**Character Preview panel (right side or below, appears after selection/generation):**
- Card with 4 preview slots in a row:
  - "Front" — face portrait
  - "3/4 View" — angled portrait
  - "Full Body Front" — standing pose
  - "Full Body Side" — side profile
- Each slot: 120x160px placeholder with loading shimmer or generated image
- Below: "Regenerate Character" button with refresh icon (ghost style)
- A small note: "Character will remain consistent across all shots" with a link/chain icon in zinc-500

**Bottom action bar:**
- "← Back" + "Next: Branding →" (indigo)

Desktop only, 1280px.
```
