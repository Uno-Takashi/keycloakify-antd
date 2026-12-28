import { lazy, Suspense, useMemo } from "react";
import { useColorScheme } from "./colorScheme";
import { useI18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { readThemeSettings } from "./settings";
import Template from "./Template";
import { ThemeContext } from "./theme-context";
import { ThemeRoot } from "./ui";
import UserProfileFormFields from "./UserProfileFormFields";

const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));

/** Ask for the password twice when it is set. */
const doMakeUserConfirmPassword = true;

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const settings = useMemo(() => readThemeSettings(kcContext.properties), [kcContext.properties]);

    const { scheme, toggleScheme } = useColorScheme(settings.colorScheme);

    const themeContext = useMemo(
        () => ({ settings, scheme, toggleScheme }),
        [settings, scheme, toggleScheme]
    );

    return (
        <ThemeRoot
            settings={settings}
            scheme={scheme}
            direction={kcContext.locale?.rtl === true ? "rtl" : "ltr"}
        >
            <ThemeContext value={themeContext}>
                <KcPageContent kcContext={kcContext} />
            </ThemeContext>
        </ThemeRoot>
    );
}

function KcPageContent(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const { i18n } = useI18n({ kcContext });

    const pageProps = { i18n, Template };

    return (
        <Suspense>
            {(() => {
                switch (kcContext.pageId) {
                    case "login.ftl":
                        return <Login kcContext={kcContext} {...pageProps} />;
                    case "register.ftl":
                        return (
                            <Register
                                kcContext={kcContext}
                                {...pageProps}
                                UserProfileFormFields={UserProfileFormFields}
                                doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                            />
                        );
                    default:
                        return null;
                }
            })()}
        </Suspense>
    );
}
