# Blog page overrides — Pet24

Prefer the classic Pet24 magazine layout (green hero band + floating category chips).

## Keep

- Warm header bar `#fffdf9`
- Dark green gradient hero
- Featured split card + 3-column grid
- Brand colors / IranianSans

## Light fixes only

- Category chips: `aria-pressed`, min touch height
- Pagination: real buttons + aria labels (not clickable spans)
- Card images: `aspect-[16/10]` to reduce layout shift
- Titles/excerpts: `line-clamp` for even cards
- Decorative icons: `aria-hidden`
