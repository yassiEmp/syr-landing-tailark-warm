# Landing — Tailark-W (Warm & Emotional)

Built using Tailark UI blocks installed via the shadcn registry CLI, then customized in place with verbatim SYR copy and a rose-led, serif-display, soft-halo treatment.

## Tailark blocks installed (registry URL → local path)

1. `https://tailark.com/r/hero-section-6.json` → `components/hero-section.tsx` (Section 1)
2. `https://tailark.com/r/content-1.json` → `components/content-1.tsx` (Section 2 — The Mirror)
3. `https://tailark.com/r/features-7.json` → `components/features-7.tsx` (Section 4 — How it works, 3 cards)
4. `https://tailark.com/r/features-4.json` → `components/features-4.tsx` (Section 5 — What SYR is for, 4 cases)
5. `https://tailark.com/r/testimonials-3.json` → `components/testimonials.tsx` (repurposed for Section 6 — What SYR is NOT)
6. `https://tailark.com/r/logo-cloud-1.json` → `components/logo-cloud.tsx` (repurposed for Section 8 — Reddit social proof quotes)
7. `https://tailark.com/r/pricing-2.json` → `components/pricing.tsx` (Section 9)
8. `https://tailark.com/r/faqs-2.json` → `components/faqs-2.tsx` (Section 10)
9. `https://tailark.com/r/call-to-action-1.json` → `components/call-to-action.tsx` (Section 11)
10. `https://tailark.com/r/footer-4.json` → `components/footer.tsx`

Sections 3 (The Turn) and 7 (Privacy Promise) are short text-only blocks rendered inline in `app/page.tsx` — not separate Tailark blocks since Tailark has no good text-only narrative variant.

## Notes on block selection

- Skipped `hero-section-1..5` because they pull `@motion-primitives/*` registry deps; that registry is currently rate-limiting (HTTP 429) which makes the CLI install fail. `hero-section-6` has zero motion-primitives deps and installed cleanly.
- The Tailark `logo-cloud-1` block was a brand SVG strip (Spotify/Vercel/etc.) — not useful for SYR. I rewrote its body to use the same outer section structure but with Reddit-style italic quote cards, since the user's copy file specifies exactly those quotes verbatim. Same applies to `testimonials-3`, repurposed for the "SYR is not" list.

## Style overrides (Warm & Emotional)

- Display: Fraunces serif via `next/font` → `--font-serif` token; applied with `font-serif` Tailwind utility on every section heading and italic emphasis.
- Palette: only `--rose`, `--rose-light`, `--rose-dark` tokens already in `app/globals.css`. No new hex.
- Soft gradient halos under hero, "Three things change", final CTA, and pricing.
- Italic Reddit quotes with rose-tinted left borders.

## Auth-aware CTA

`components/start-cta.tsx` uses `useAuthState()` from `features/auth/hooks/use-auth-state.ts`:
- signed-out → `/sign-up`
- signed-in, no org → `/onboarding`
- signed-in + org → `/dashboard`
