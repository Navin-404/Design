# AI Visibility Report - UI Design Showcase

This project demonstrates three distinct UI design patterns implemented in Next.js with Tailwind CSS, based on specific visual references.

## 🎨 Theme Breakdowns

### 1. Modern Dashboard (Procurement Style)


A high-contrast, hybrid dashboard designed for financial or procurement data. It blends a light gray background with dark, gradient-filled content cards.

* **Primary Palette:**
    * **Background:** `#E3E3E3` (Light Gray)
    * **Cards:** Dark Gradients (`#2C2C2E` to `#1C1C1E`) and translucent white overlays.
    * **Accent:** **Coral Red (`#FF4F5B`)** used for active states, notifications, and key alerts.
* **Typography:**
    * **Font:** `Inter` (Sans-Serif).
    * **Style:** Headers are large and tightly tracked. Numbers are bold and prominent.
* **Layout Principles:**
    * **Bento Grid:** The layout uses a strict grid of highly rounded cards (`rounded-[32px]`).
    * **Soft vs Hard:** The background is soft and neutral, while the cards are dark and hard-edged, creating a "floating" effect.
    * **Visual Richness:** Uses blurred background blobs and gradients to add depth without clutter.

### 2. Clean Light Dashboard (Scheduler Style)
*Ref: Image 3 - `image_236646.jpg`*

A productivity-focused interface imitating a task manager or calendar application. It focuses on clarity, whitespace, and pastel status indicators.

* **Primary Palette:**
    * **Global Background:** `#F3E8FF` (Soft Lilac/Pink).
    * **App Background:** Pure White (`#FFFFFF`).
    * **Priority Pills:** Pastel backgrounds with saturated text:
        * High: `#FFE4E6` / `#F43F5E` (Pink/Red)
        * Medium: `#E0E7FF` / `#6366F1` (Indigo)
* **Typography:**
    * **Font:** `Inter`.
    * **Style:** High hierarchy. Huge headers for the detail view, small uppercase labels for metadata.
* **Layout Principles:**
    * **Master-Detail Pattern:** A fixed-width list on the left and a fluid detail view on the right.
    * **Icon Sidebar:** A slim, minimal sidebar for navigation, maximizing horizontal space for content.
    * **Soft Shadows:** Cards use very subtle, large-spread shadows to lift off the white background.

### 3. Dark Crypto Dashboard
*Ref: Image 1 - `image_2369a6.jpg`*

(Unchanged) A cyberpunk/Web3 aesthetic with neon accents on a deep navy background.

---

## 🛠 Usage

1.  Run the project: `npm run dev`
2.  Use the **Switch Theme** button in the top right.
3.  Observe how the same underlying data (questions, metrics) is presented differently in each view.