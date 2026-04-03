# 创建向导 Step 4 — 品牌元素

## 页面概述
用户上传 Logo、选择品牌色、输入 Slogan 和促销信息。

## v0 Prompt

```
Create a dark-themed wizard step 4 page for "VideoPro" — brand elements setup.

Design system: Background #09090B, surface #18181B, borders #3F3F46, primary indigo-500 (#6366F1). Text: white #FAFAFA, secondary #A1A1AA. Font: Inter. Cards 12px radius, buttons 8px radius, inputs 8px radius.

**Layout:** Same sidebar + wizard stepper (Step 4 "Branding" active, Steps 1-3 completed).

**Main content (max-width 800px, centered):**

Title: "Brand Elements" (24px bold) + subtitle "Add your brand identity to the video. All fields are optional." (zinc-400)

**Section 1: Logo Upload**
- Label: "Brand Logo" with "(Optional)" tag in zinc-500
- Upload area (compact, horizontal layout, 80px height):
  - Left: Square dashed-border zone (80x80px, zinc-700 dashed border) with upload icon
  - Right of zone: "Upload your logo" title + "PNG or SVG with transparent background recommended" in zinc-500
  - After upload: Shows the logo thumbnail replacing the upload zone, with X button to remove
- Below: "Logo will appear in the opening and closing frames" in zinc-500 small text

**Section 2: Brand Colors**
- Label: "Brand Colors" with "(Optional)" tag
- Row layout:
  - "Primary Color" — A color swatch circle (40px, showing the color) + text input showing hex value "#6366F1" + a small color-picker popup icon
  - "Secondary Color" — same treatment, defaulting to a complementary color
  - "Auto-detect from logo" link text in indigo (if logo is uploaded, this auto-fills)
- Below: a small preview strip showing how the colors look as a gradient bar (8px height, rounded, full width)

**Section 3: Slogan**
- Label: "Brand Slogan" with "(Optional)" tag
- Single line text input (full width, zinc-900 bg, zinc-700 border):
  - Placeholder: 'e.g. "Beauty Starts from Within"'
- Character count: "0/50" right-aligned in zinc-500

**Section 4: Promotional Info**
- Label: "Promotional Message" with "(Optional)" tag
- Single line text input:
  - Placeholder: 'e.g. "Limited Time 20% Off" or "Search XX on Tmall"'
- Subtitle: "This will appear in the closing CTA frame" in zinc-500

**Section 5: Preview (right column or below)**
A mock "end frame" preview card (16:9 aspect ratio, zinc-900 bg, 12px radius):
- Shows a centered layout of:
  - Logo (top center)
  - Product image (center)
  - Slogan text below product
  - Promotional message at bottom
  - Brand color accent as border/underline elements
- This updates live as user fills in fields
- Title above: "End Frame Preview" with an eye icon

**Bottom action bar:**
- "← Back" + "Next: Confirm →" (indigo)

Desktop only, 1280px.
```
