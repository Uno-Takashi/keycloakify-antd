import { App, ConfigProvider, theme } from "antd";
import type { ThemeRootProps } from "../../src/login/ui-contract";

export function ThemeRoot(props: ThemeRootProps) {
    const { settings, scheme, direction, children } = props;

    return (
        <ConfigProvider
            direction={direction}
            componentSize="large"
            // Ant Design puts a space between two Chinese characters of a button ("登 录").
            // The same rule would split Japanese words such as "登録".
            button={{ autoInsertSpace: false }}
            theme={{
                algorithm: scheme === "dark" ? theme.darkAlgorithm : theme.defaultAlgorithm,
                token: {
                    ...(settings.primaryColor !== undefined && {
                        colorPrimary: settings.primaryColor,
                        colorLink: settings.primaryColor
                    }),
                    ...(settings.radius !== undefined && { borderRadius: settings.radius })
                }
            }}
        >
            <App>{children}</App>
        </ConfigProvider>
    );
}
