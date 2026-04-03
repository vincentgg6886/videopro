# Auth Pages (Login / Register)

## 页面概述
用户登录和注册页面，简洁的居中表单布局。

## v0 Prompt

```
Create dark-themed login and register pages for "VideoPro" — an AI video ad generation platform.

Design system: Background #09090B, card surface #18181B, borders #3F3F46, primary indigo-500 (#6366F1), text white (#FAFAFA) and zinc-400 (#A1A1AA). Font: Inter. Buttons 8px radius, cards 16px radius, inputs 8px radius.

**Login Page:**

Full viewport, centered layout. Two-column split:

- Left half (50%): A gradient background (dark indigo to dark violet, very subtle) with:
  - Large "VideoPro" logo and tagline "Turn product photos into professional TVC ads"
  - Below: A semi-transparent card showing a before/after — casual product photo on left, polished video frame on right
  - Decorative floating elements: small film strip icons, sparkle particles, very subtle

- Right half (50%): Centered vertically, a form card (max-width 400px, padding 32px):
  - Heading: "Welcome back" (24px, bold, white)
  - Subheading: "Sign in to your account" (14px, zinc-400)
  - Form fields (all with zinc-900 background, zinc-700 border, 40px height):
    - Email input with mail icon
    - Password input with lock icon and show/hide toggle
  - "Forgot password?" link (indigo-500, right-aligned, small text)
  - "Sign In" button (full width, indigo-500 background, white text, 44px height)
  - Divider line with "or" text centered
  - "Sign in with Google" button (full width, zinc-800 background, with Google icon) — grayed out with "Coming Soon" badge
  - Bottom text: "Don't have an account?" + "Sign up" link in indigo-500

**Register Page (same layout, different form):**

- Right half form:
  - Heading: "Create your account"
  - Subheading: "Start creating professional video ads"
  - Fields: Full name, Email, Password (with strength indicator bar below), Confirm password
  - Checkbox: "I agree to the Terms of Service and Privacy Policy" (links in indigo)
  - "Create Account" button (full width, indigo-to-violet gradient)
  - Bottom: "Already have an account?" + "Sign in" link

Show both pages. Desktop only, 1280px width.
```
