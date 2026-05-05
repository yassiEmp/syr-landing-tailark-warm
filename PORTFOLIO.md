# Tailark · Warm

## Inspiration
Built on top of [Tailark](https://tailark.com) — a shadcn-registry library of pre-composed marketing blocks. Tailark's appeal here is reliability: every section is a proven shape (hero-6, features-7, pricing-2, faqs-2) that I could install with `npx shadcn add <url>` and then re-skin in place. The brief — couples on the edge of a hard conversation — needed a page that felt warm and safe rather than novel. Tailark's calm, content-first structure was a natural fit, and the rose-led "Warm & Emotional" treatment was painted on top rather than wrestled in.

## Design choices
- Display type: Fraunces serif via `next/font` on every section heading and italic emphasis.
- Palette: only the existing `--rose`, `--rose-light`, `--rose-dark` tokens — no new hex anywhere.
- Soft rose gradient halos behind hero, "three things change", final CTA, and pricing.
- Italic Reddit-style quote cards with rose-tinted left borders for the social-proof section.
- Repurposed `logo-cloud-1` (originally a brand strip) into Reddit quote cards, and `testimonials-3` into the "What SYR is NOT" comparison list.
- Sections 3 (The Turn) and 7 (Privacy Promise) rendered inline in `app/page.tsx` because Tailark has no good text-only narrative block.
- Auth-aware CTA via `useAuthState`: signed-out → `/sign-up`, signed-in no org → `/onboarding`, otherwise `/dashboard`.

## What works
- Pricing (`pricing-2`) is unusually clean — three columns with no decorative noise, lets the $9.99 anchor breathe.
- Hero feels safe, not aggressive — exactly right for the audience state.
- Reddit-quote treatment with rose left borders reads as authentic, not "testimonial-y".
- Build is rock-solid because every block is registry-grade.

## What doesn't
- The page reads slightly generic — Tailark's blocks are everywhere on the indie-hacker web, so it lacks an ownable visual signature.
- `faqs-2` is functional but flat — a denser, two-column FAQ would suit the page better.
- Repurposed `logo-cloud` and `testimonials-3` work but never escape feeling like blocks-with-new-copy.

## Verdict in the bake-off
Round 1 winner. The cleanest, lowest-risk variant — every section ships without rework. If this is the variant we ship, port `faqs-3` from tailark-B over the current `faqs-2` for a denser FAQ rhythm. Otherwise, the quote-card pattern and the rose halo composition are worth carrying forward.
