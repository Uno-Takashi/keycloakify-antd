import { Card as AntCard, Divider as AntDivider, Flex, theme } from "antd";
import type { CardProps, DividerProps, Gap, StackProps } from "../../src/login/ui-contract";

export function Card(props: CardProps) {
    const { children, footer } = props;

    const { token } = theme.useToken();

    return (
        <AntCard
            variant="borderless"
            style={{ boxShadow: token.boxShadowTertiary }}
            styles={{ body: { padding: token.paddingXL } }}
        >
            {children}
            {footer !== undefined && footer !== null && (
                <>
                    <AntDivider />
                    <div className="kc-card__footer">{footer}</div>
                </>
            )}
        </AntCard>
    );
}

export function Divider(props: DividerProps) {
    const { children } = props;

    return <AntDivider plain>{children}</AntDivider>;
}

const gaps: Record<Gap, number> = { none: 0, xs: 4, sm: 8, md: 16, lg: 24 };

const alignments = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    stretch: "stretch",
    baseline: "baseline"
} as const;

const justifications = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    between: "space-between"
} as const;

export function Stack(props: StackProps) {
    const {
        id,
        as = "div",
        direction = "column",
        gap = "md",
        align,
        justify,
        wrap = false,
        className,
        children
    } = props;

    const isList = as === "ul" || as === "ol";

    return (
        <Flex
            id={id}
            component={as}
            vertical={direction === "column"}
            gap={gaps[gap]}
            align={align === undefined ? undefined : alignments[align]}
            justify={justify === undefined ? undefined : justifications[justify]}
            wrap={wrap}
            className={className}
            style={isList ? { margin: 0, padding: 0, listStyle: "none" } : undefined}
        >
            {children}
        </Flex>
    );
}
