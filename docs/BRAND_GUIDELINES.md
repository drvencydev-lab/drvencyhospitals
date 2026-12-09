# Brand Guidelines — Dr. Venky's Animal Hospital

## 1. Logo & Visual Identity Rules (Strict)
1. **Official Assets Only:**
   - Full Horizontal Logo: `/images/brand/logo-full.jpg`
   - Emblem / Favicon / App Icon: `/images/brand/favicon-emblem.png`
2. **No Alteration:** Never redesign, recreate, recolor, stretch, crop, or distort the official logo or emblem.
3. **Typography Hierarchy in Lockup:**
   - **"Dr. Venky's"** is the primary brand mark (bold, high-contrast black `#0A0F1A`).
   - **"Animal Hospital"** MUST remain visually secondary (lighter weight, wider tracking, smaller scale) to "Dr. Venky's".
4. **Clear Space & Backgrounds:** Always place the logo on clean white (`#FFFFFF`) or ultra-light neutral (`#F8FAFC`) surfaces with generous padding.

---

## 2. Brand Color Palette (Derived Directly from Official Logo)
| Token | Hex | Role & Usage |
| :--- | :--- | :--- |
| `--brand-emerald` | `#169A00` | Primary medical care, wellness, trust, 24/7 open status, protective hand & medical cross in logo |
| `--brand-emerald-dark` | `#117A00` | Hover states, active pills, high-contrast emerald text on white |
| `--brand-emerald-soft` | `#ECFDF3` | Subtle tint for verified badges, diagnostic highlights, wellness cards |
| `--brand-blue` | `#0077C8` | Veterinary clinical authority, canine silhouette in logo, primary links & portal accents |
| `--brand-blue-dark` | `#005A99` | Hover/focus states for secondary CTAs and clinical headers |
| `--brand-blue-soft` | `#EFF6FF` | Clinical info callouts, doctor credential pills |
| `--brand-orange` | `#F97316` | Warmth, compassion, feline silhouette in logo, 24/7 Emergency Care CTA & urgent triage badges |
| `--brand-orange-dark` | `#C2410C` | High-contrast emergency button hover & alert text |
| `--brand-orange-soft` | `#FFF7ED` | Emergency alert banners & urgent care callouts |
| `--surface-white` | `#FFFFFF` | Primary clean clinical canvas |
| `--surface-slate` | `#F8FAFC` | Alternating section backgrounds & card containers |
| `--ink-primary` | `#0F172A` | Primary headings & body copy (WCAG AAA on white) |
| `--ink-secondary` | `#475569` | Supporting copy, captions, secondary labels |
| `--border-subtle` | `#E2E8F0` | Hairline 1px borders on cards, tables, and form inputs |

---

## 3. Typography System
- **Display & Headings:** `Plus Jakarta Sans` (Weights 600, 700, 800; tight tracking `-0.02em` for editorial clinical authority).
- **Body & UI:** `Inter` (Weights 400, 500, 600; generous line-height `1.65` for effortless readability by stressed pet parents).
- **Clinical Data / Timestamps / IDs:** `JetBrains Mono` (Appointment IDs, phone numbers, lab reference ranges).

---

## 4. UI / UX & Component Standards
- **Clinical Warmth, Not Generic AI:** Clean white canvas, crisp 1px `#E2E8F0` borders, generous whitespace, rounded `16px` (`rounded-2xl`) cards, `12px` (`rounded-xl`) buttons/inputs, subtle elevation (`shadow-sm` -> `shadow-md` on hover).
- **Accessibility:** Minimum 4.5:1 contrast ratio, 44px+ touch targets on mobile, keyboard-navigable menus/modals, visible focus rings (`ring-2 ring-[#0077C8]`).
- **Dynamic Control:** Primary brand colors, logo URL, emergency banner copy, and phone numbers are stored in `site_settings` so hospital admins can update them from the CMS without code deploys.
