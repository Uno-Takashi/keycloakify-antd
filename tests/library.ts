/**
 * What the tests need to know about the component library of this theme.
 * Every other test file is the same in all themes of the family.
 */
export const library = {
    name: "Ant Design",

    /** The name of the theme in Keycloak, as in `vite.config.ts`. */
    themeName: "antd",

    /**
     * Where the first Keycloak of the end-to-end tests listens (the second one on the next
     * port). Each theme of the family has its own, so that their tests can run side by side.
     */
    e2ePort: 18080,

    /** Packages only `src/login/ui/` may import. */
    packages: /^(antd|@ant-design\/)/,

    /**
     * Whether the library's own colours have the contrast WCAG AA asks for (4.5:1).
     * Ant Design's primary colour does not, see docs/limits.md: the pages are then checked
     * for everything but contrast, and for contrast with `configuredPrimaryColor`.
     */
    paletteHasEnoughContrast: { light: false, dark: false },

    /** A primary colour with enough contrast in the light scheme: Ant Design's `blue-7`. */
    configuredPrimaryColor: "#0958d9"
} as const;
