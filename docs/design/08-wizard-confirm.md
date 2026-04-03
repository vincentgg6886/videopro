# 创建向导 Step 5 — 确认 & 生成

## 页面概述
汇总所有设置的最终确认页，一键开始生成。

## v0 Prompt

```
Create a dark-themed wizard step 5 confirmation page for "VideoPro" — review all settings before generating.

Design system: Background #09090B, surface #18181B, borders #3F3F46, primary indigo-500 (#6366F1), violet-500 (#8B5CF6), emerald-500 (#10B981). Text: white #FAFAFA, secondary #A1A1AA. Font: Inter. Cards 12px radius, buttons 8px radius.

**Layout:** Same sidebar + wizard stepper (Step 5 "Confirm" active, all previous steps completed with emerald checkmarks).

**Main content (max-width 960px, centered):**

Title: "Review & Generate" (24px bold) + subtitle "Review your settings before generating. You can go back to any step to make changes." (zinc-400)

**Summary cards (vertical stack, each card is #18181B, 12px radius, padding 20px):**

**Card 1: Product**
- Header row: "Product" label (bold) + "Edit" link (indigo text, right-aligned)
- Content: horizontal layout:
  - Left: Product image thumbnail (80x80, 8px radius)
  - Right:
    - Product name: "XX Brightening Serum" (bold)
    - Category: "Skincare / Serum" tag pill
    - Key selling points: 3 small tag pills (zinc-700 bg)
    - Target audience: "Women 25-35" in zinc-400

**Card 2: Ad Settings**
- Header: "Ad Settings" + "Edit" link
- Grid layout (2x2):
  - "Scene": Elevator Ad (with icon)
  - "Duration": 15 seconds
  - "Aspect Ratio": 9:16 Portrait
  - "Style": Premium (with small color swatch)

**Card 3: Character**
- Header: "Character" + "Edit" link
- Horizontal: Character preview thumbnail (60x80, rounded) + description "Young Professional Female, 25-30, confident and natural"

**Card 4: Brand Elements**
- Header: "Brand Elements" + "Edit" link
- Content:
  - Logo: small thumbnail or "Not provided" in zinc-500
  - Colors: two color swatches
  - Slogan: text or "Not provided"
  - Promo: text or "Not provided"

---

**Generation info panel (below the summary, indigo/5 bg, indigo border-left 3px, 12px radius):**
- Left: Sparkle icon (indigo)
- Content:
  - "Estimated generation time: ~4 minutes" (bold)
  - "This will use 1 credit from your plan (38 remaining)" in zinc-400
  - "AI will generate a complete 15-second TVC ad with 5 shots, character consistency, voiceover, and background music." in zinc-400

---

**Bottom action bar (sticky, 72px):**
- Left: "← Back" ghost button
- Center: empty
- Right: Large "Generate Video ✨" button (indigo-to-violet gradient, 48px height, 12px radius, with sparkle icon, slightly larger than usual buttons)

When the generate button is hovered, it should have a subtle pulse/glow effect implied by the design.

Desktop only, 1280px.
```
