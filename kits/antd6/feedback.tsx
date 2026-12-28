import { Alert as AntAlert, Flex, Spin } from "antd";
import type { AlertProps, SpinnerProps } from "../../src/login/ui-contract";

export function Alert(props: AlertProps) {
    const { id, tone, title, children } = props;

    if (title === undefined) {
        return <AntAlert id={id} type={tone} showIcon title={children} />;
    }

    return <AntAlert id={id} type={tone} showIcon title={title} description={children} />;
}

export function Spinner(props: SpinnerProps) {
    const { label } = props;

    return (
        <Flex justify="center">
            <output aria-label={label}>
                <Spin />
            </output>
        </Flex>
    );
}
