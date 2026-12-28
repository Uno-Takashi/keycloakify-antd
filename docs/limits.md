# Limits

What the theme does not do, and what was decided on purpose.

## Colour contrast of Ant Design's blue

The primary colour is Ant Design's own (`#1677ff`). White text on it, and the colour as link text on white, has a
contrast of 4.1:1; WCAG 2 level AA asks for 4.5:1 for text of this size. In the dark scheme Ant Design's link
colour on the dark card is lower still (about 3.5:1). The theme keeps Ant Design's palette so that the login page
looks like an Ant Design application.

Set `LOGIN_THEME_PRIMARY_COLOR` to a colour with enough contrast when level AA is required, for example
`#0958d9` (6:1 with white, Ant Design's `blue-7`). With that value axe reports no violation in the light scheme;
this is tested. Every other colour of the theme passes in both schemes.

## Not included

- The account console, the admin console and e-mails. They keep Keycloak's own look.
- Texts inside Ant Design's own components are not translated (only "No data" in an empty select is ever shown).
- Marks of identity providers that are not in Simple Icons (Microsoft, LinkedIn) or that the theme does not know:
  the button shows the provider's name only.
- Custom pages added by Keycloak extensions. See "Styling a custom page" in Keycloakify's documentation.

## Differences from Keycloakify's default pages

- Positive `tabindex` values are gone: the tab order is the order on the page.
- The consent page shows the links to the client's terms and privacy policy, as Keycloak's own template does
  (Keycloakify's page prints the policy's address as text instead).
- The screen-reader text "Warning alert:" on the recovery codes page, an English text that is not one of
  Keycloak's messages, is not shown; the alert is announced by its role.
- Element ids that only held PatternFly's layout together are gone: `kc-header`, `kc-content-wrapper`,
  `kc-form-wrapper`, `kc-locale-wrapper`, `kc-locale-dropdown`, `language-switch1`, `kc-registration-container`
  and `kc-form-options` on pages where it was empty.

## Not tried

A real phone, real Safari (WebKit is tested through Playwright), a screen reader, Windows contrast themes,
Keycloak versions other than the ones in [compatibility.md](compatibility.md), reCAPTCHA with a real key, a real
passkey.
