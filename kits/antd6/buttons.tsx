import { Button as AntButton, Flex, theme, Typography } from "antd";
import type {
    ButtonProps,
    ChoiceButtonProps,
    IconButtonProps,
    LinkButtonProps
} from "../../src/login/ui-contract";
import { Icon } from "./Icon";

const variants = {
    primary: { type: "primary" },
    default: { type: "default" },
    danger: { color: "danger", variant: "solid" },
    text: { type: "link" }
} as const;

export function Button(props: ButtonProps) {
    const {
        id,
        variant = "default",
        type = "button",
        name,
        value,
        form,
        formNoValidate,
        disabled,
        block,
        icon,
        tabIndex,
        autoFocus,
        className,
        data,
        onClick,
        children
    } = props;

    return (
        <AntButton
            {...variants[variant]}
            {...data}
            id={id}
            htmlType={type}
            name={name}
            value={value}
            form={form}
            formNoValidate={formNoValidate}
            disabled={disabled}
            block={block}
            icon={icon === undefined ? undefined : <Icon name={icon} />}
            tabIndex={tabIndex}
            autoFocus={autoFocus}
            className={className}
            aria-label={props["aria-label"]}
            aria-controls={props["aria-controls"]}
            onClick={onClick}
        >
            {children}
        </AntButton>
    );
}

export function LinkButton(props: LinkButtonProps) {
    const { id, href, variant = "default", block, iconNode, tabIndex, children } = props;

    return (
        <AntButton
            {...variants[variant]}
            id={id}
            href={href}
            block={block}
            icon={iconNode}
            tabIndex={tabIndex}
        >
            {children}
        </AntButton>
    );
}

export function IconButton(props: IconButtonProps) {
    const { id, icon, tabIndex, onClick } = props;

    return (
        <AntButton
            id={id}
            type="text"
            shape="circle"
            htmlType="button"
            icon={<Icon name={icon} />}
            tabIndex={tabIndex}
            aria-label={props["aria-label"]}
            aria-pressed={props["aria-pressed"]}
            onClick={onClick}
        />
    );
}

export function ChoiceButton(props: ChoiceButtonProps) {
    const { id, type = "submit", name, value, icon, disabled, title, description, onClick } = props;

    const { token } = theme.useToken();

    return (
        <AntButton
            id={id}
            htmlType={type}
            name={name}
            value={value}
            disabled={disabled}
            block
            className="kc-choice"
            onClick={onClick}
        >
            <Flex align="center" gap={16} style={{ width: "100%" }}>
                {icon !== undefined && <Icon name={icon} size={24} />}
                <span className="kc-choice__text">
                    <Typography.Text strong>{title}</Typography.Text>
                    {description !== undefined && (
                        <Typography.Text style={{ color: token.colorTextSecondary }}>
                            {description}
                        </Typography.Text>
                    )}
                </span>
                <Icon name="chevronRight" />
            </Flex>
        </AntButton>
    );
}
