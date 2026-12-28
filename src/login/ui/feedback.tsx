import { Alert as AntAlert, Flex, Spin } from "antd";
import type { AlertProps, SpinnerProps } from "../ui-contract";

export function Alert(props: AlertProps) {
    const { id, tone, children } = props;

    return <AntAlert id={id} type={tone} showIcon title={children} />;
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
