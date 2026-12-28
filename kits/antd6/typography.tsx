import { theme, Typography } from "antd";
import type { CodeBlockProps, HeadingProps, LinkProps, TextProps } from "../../src/login/ui-contract";

/** The page is a small card: a first-level heading as large as Ant Design's would not fit. */
const headingSizes = { 1: "fontSizeHeading3", 2: "fontSizeHeading4", 3: "fontSizeHeading5" } as const;

export function Heading(props: HeadingProps) {
    const { id, level, children } = props;

    const { token } = theme.useToken();

    return (
        <Typography.Title
            id={id}
            level={level}
            style={{ margin: 0, fontSize: token[headingSizes[level]], overflowWrap: "anywhere" }}
        >
            {children}
        </Typography.Title>
    );
}

const tones = {
    default: undefined,
    info: undefined,
    // Not Ant Design's `secondary`: its colour has too little contrast for small text (3.9:1).
    muted: undefined,
    success: "success",
    warning: "warning",
    error: "danger"
} as const;

export function Text(props: TextProps) {
    const { id, as = "span", tone = "default", size = "md", strong, live, className, children } = props;

    const { token } = theme.useToken();

    const shared = {
        id,
        className,
        type: tones[tone],
        strong,
        "aria-live": live === true ? ("polite" as const) : undefined,
        style: {
            color: tone === "muted" ? token.colorTextSecondary : undefined,
            fontSize: size === "sm" ? token.fontSizeSM : undefined,
            margin: 0
        }
    };

    if (as === "span") {
        return <Typography.Text {...shared}>{children}</Typography.Text>;
    }

    return <Typography.Paragraph {...shared}>{children}</Typography.Paragraph>;
}

export function Link(props: LinkProps) {
    const { id, href, tabIndex, external = false, onClick, children } = props;

    return (
        <Typography.Link
            id={id}
            href={href}
            tabIndex={tabIndex}
            aria-label={props["aria-label"]}
            onClick={onClick}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
            {children}
        </Typography.Link>
    );
}

export function CodeBlock(props: CodeBlockProps) {
    const { id, children } = props;

    const { token } = theme.useToken();

    return (
        <pre
            id={id}
            className="kc-code"
            style={{
                background: token.colorFillTertiary,
                border: `1px solid ${token.colorBorderSecondary}`,
                borderRadius: token.borderRadius,
                color: token.colorText,
                fontFamily: token.fontFamilyCode
            }}
        >
            {children}
        </pre>
    );
}
