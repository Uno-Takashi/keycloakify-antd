# Research

## What exists (2026-12-28)

| Library    | npm downloads / month | Reusable Keycloakify theme                                                   |
| ---------- | --------------------- | ---------------------------------------------------------------------------- |
| MUI        | 62.8 M                | a starter on the official list, last changed 2026-07, not packaged           |
| Bootstrap  | 34.2 M                | none                                                                         |
| Ant Design | 23.8 M                | none                                                                         |
| Mantine    | 18.2 M                | none                                                                         |
| Chakra UI  | 9.7 M                 | none current (one for Chakra 1 and Keycloakify 2)                            |
| daisyUI    | 6.7 M                 | none                                                                         |
| shadcn/ui  | —                     | `@oussemasahbeni/keycloakify-login-shadcn`, maintained, on the official list |
| Basecoat   | 0.4 M                 | none                                                                         |

Sources: the "Starter Themes" page of the Keycloakify documentation, GitHub repository and code search, the npm
registry.

## Decisions

- **Classic Keycloakify 11 project, not an extension package.** `npx keycloakify init` can install a theme from
  npm, but that route is built on `@keycloakify/login-ui`, whose README says not to use it yet. A project that
  ejects every page works with the stable API and can be cloned and changed, which is how Keycloakify themes are
  shared today. Reconsider when `login-ui` is announced.
- **A UI contract between pages and library.** 38 pages times six libraries would be 228 pages to keep correct.
  With the contract there are 38 pages and six small adapters (26 components each), and a fix to a page is the same
  file in every theme.
- **No `antd` `Form`.** Keycloak expects the browser to post a plain HTML form. Ant Design's inputs, checkboxes
  and radios are real form controls and post by themselves; its `Select` is not, so the adapter adds hidden inputs.
- **Own password toggle.** The eye of `Input.Password` cannot be focused with the keyboard; the adapter uses an
  `Input` with a real button as suffix.
- **`autoInsertSpace: false`.** Ant Design separates two Chinese characters on a button; the rule also matches
  two-kanji Japanese words ("登録" became "登 録").
- **Brand marks from Simple Icons** (CC0) instead of the Font Awesome classes Keycloak sends, which need the
  default theme's stylesheets. Microsoft and LinkedIn are not in that collection and show their name only.
- **Settings as server environment variables**, the mechanism Keycloakify documents; the names are the same in
  every theme of the family (`LOGIN_THEME_*`).
- **Keycloakify's own stories as test data.** They cover 38 pages in many states and are maintained upstream.
- **Positive `tabIndex` values of the default theme are dropped**: the order of the page is the tab order.

## Open

- Whether `zeroRuntime` of Ant Design 6 (static CSS instead of CSS-in-JS) is worth it for the first paint.
- Ant Design's own locale files (texts inside its components) are not loaded; the theme uses none of those texts
  except the "no data" text of an empty select.
