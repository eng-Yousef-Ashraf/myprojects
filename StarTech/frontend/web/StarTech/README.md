# StarTech web: design system foundation

React + Material UI, with light/dark mode and English/Arabic (RTL). Shared by admin and seller.

## Run it
Needs a recent Node.js (20.19+ or 22.12+).

    npm install
    npm run dev

## Where things live
| File | What to change there |
|---|---|
| `src/theme/palette.js` | Colours (light and dark) |
| `src/theme/typography.js` | Fonts and text sizes |
| `src/theme/components.js` | Buttons, inputs, cards, tables, side menu |
| `src/i18n/locales/*.json` | All on-screen text |
| `src/providers/AppProviders.jsx` | Theme, direction and mode setup |
| `src/components/common/` | Your reusable components |
| `src/App.jsx` | All routes |
| `src/layouts/` | Side menu and top bar |
| `src/pages/` | `auth`, `seller`, `admin`, `shared` |
| `src/store/` | Sample data and actions (your future API calls) |

## Pages
Start at `/seller/login` or `/admin/login`. Any email and password work: **there is no real login or route protection yet.**
Data is saved in the browser. To reset it, clear the `startech-data` key in DevTools → Application → Local Storage.

## Rules for new pages
1. **No hard-coded colours.** Use `sx={{ color: 'text.secondary', bgcolor: 'soft.primary' }}`.
2. **No hard-coded text.** Add a key to both JSON files and use `t('nav.orders')`.
3. **Buttons:** `color="ink"` for the main action, `color="volt"` for deals, `color="error"` for reject or delete.
4. **Spacing unit is 4px,** not MUI's usual 8px: `p: 4` means 16px.
5. **RTL:** write `marginLeft` as normal in `sx`; it flips automatically. Inline `style={{}}` does **not** flip, so avoid it.
6. **Directional icons** (arrows, chevrons) don't flip by themselves. Add `sx={(theme) => ({ transform: theme.direction === 'rtl' ? 'scaleX(-1)' : 'none' })}`.
7. **Prices and dates:** use `formatPrice` and `formatDate` from `src/utils/format.js`.
