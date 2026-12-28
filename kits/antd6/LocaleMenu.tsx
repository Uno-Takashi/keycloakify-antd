import { Button as AntButton, Dropdown } from "antd";
import type { LocaleMenuProps } from "../../src/login/ui-contract";
import { Icon } from "./Icon";

export function LocaleMenu(props: LocaleMenuProps) {
    const { label, current, languages } = props;

    return (
        <Dropdown
            trigger={["click"]}
            placement="bottomRight"
            menu={{
                selectable: true,
                selectedKeys: [current.languageTag],
                style: { maxHeight: "60vh", overflowY: "auto" },
                items: languages.map(({ languageTag, label: languageLabel, href }, index) => ({
                    key: languageTag,
                    label: (
                        <a id={`language-${index + 1}`} href={href} lang={languageTag}>
                            {languageLabel}
                        </a>
                    )
                }))
            }}
        >
            <AntButton
                id="kc-current-locale-link"
                type="text"
                htmlType="button"
                size="middle"
                icon={<Icon name="globe" />}
                aria-label={`${label}: ${current.label}`}
            >
                {current.label}
            </AntButton>
        </Dropdown>
    );
}
