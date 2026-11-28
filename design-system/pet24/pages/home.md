# Home page overrides — Pet24

Extends `MASTER.md` for the storefront homepage.

## Keep (do not override Master brand)

- Font: IranianSans (RTL Persian) — do **not** swap to Rubik/Nunito
- Primary stays brand green; CTA urgency uses `--sale` orange

## Section rules

1. Hero slider first (value / promo)
2. Categories — one job, short lead under title
3. Vet CTA — high-contrast primary block
4. Featured products → Discounts → Brands
5. Blog magazine block
6. FAQ
7. Trust strip (shipping / payment / authenticity)

## Spacing

- Section vertical rhythm: `mb-14` / `sm:mb-16` (~56–64px)
- Use `.section-title` + `.section-lead` utilities

## Accessibility

- Decorative icons: `aria-hidden="true"`
- Cover images next to titles: empty `alt` when title is adjacent
- Sticky header: `scroll-padding-top: var(--header-offset)`
