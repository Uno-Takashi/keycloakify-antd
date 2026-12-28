import {
    Button as AntButton,
    Checkbox as AntCheckbox,
    Input,
    Radio as AntRadio,
    Select as AntSelect,
    theme,
    Typography
} from "antd";
import { useState } from "react";
import type {
    ChoiceInputProps,
    FieldProps,
    PasswordInputProps,
    SelectProps,
    TextareaProps,
    TextInputProps
} from "../ui-contract";
import { Icon } from "./Icon";

export function Field(props: FieldProps) {
    const {
        htmlFor,
        label,
        required = false,
        error,
        errorId,
        helpBefore,
        helpBeforeId,
        helpAfter,
        helpAfterId,
        hidden = false,
        children
    } = props;

    const { token } = theme.useToken();

    const LabelTag = htmlFor === undefined ? "span" : "label";

    return (
        <div className="kc-field" hidden={hidden}>
            {label !== undefined && (
                <LabelTag className="kc-field__label" htmlFor={htmlFor}>
                    {label}
                    {required && (
                        <span aria-hidden="true" style={{ color: token.colorError }}>
                            {" "}
                            *
                        </span>
                    )}
                </LabelTag>
            )}
            {helpBefore !== undefined && (
                <Typography.Text
                    id={helpBeforeId}
                    type="secondary"
                    className="kc-field__message"
                    aria-live="polite"
                    style={{ marginTop: 0, marginBottom: 4 }}
                >
                    {helpBefore}
                </Typography.Text>
            )}
            {children}
            {error !== undefined && error !== null && error !== false && (
                <Typography.Text id={errorId} type="danger" className="kc-field__message" aria-live="polite">
                    {error}
                </Typography.Text>
            )}
            {helpAfter !== undefined && (
                <Typography.Text
                    id={helpAfterId}
                    type="secondary"
                    className="kc-field__message"
                    aria-live="polite"
                >
                    {helpAfter}
                </Typography.Text>
            )}
        </div>
    );
}

export function TextInput(props: TextInputProps) {
    const { invalid = false, data, size, ...rest } = props;

    return (
        <Input
            {...rest}
            {...data}
            // `size` is the size of the component in Ant Design; the attribute is `htmlSize`.
            htmlSize={size}
            status={invalid ? "error" : undefined}
            aria-invalid={invalid ? true : undefined}
        />
    );
}

export function PasswordInput(props: PasswordInputProps) {
    const { invalid = false, data, showLabel, hideLabel, toggleTabIndex, ...rest } = props;

    const [isRevealed, setIsRevealed] = useState(false);

    return (
        <Input
            {...rest}
            {...data}
            type={isRevealed ? "text" : "password"}
            status={invalid ? "error" : undefined}
            aria-invalid={invalid ? true : undefined}
            suffix={
                // Ant Design's own eye of `Input.Password` cannot be reached with the keyboard.
                <AntButton
                    type="text"
                    size="small"
                    htmlType="button"
                    icon={<Icon name={isRevealed ? "eyeOff" : "eye"} />}
                    tabIndex={toggleTabIndex}
                    aria-label={isRevealed ? hideLabel : showLabel}
                    aria-controls={rest.id}
                    aria-pressed={isRevealed}
                    onClick={() => setIsRevealed(current => !current)}
                />
            }
        />
    );
}

export function Textarea(props: TextareaProps) {
    const { invalid = false, data, ...rest } = props;

    return (
        <Input.TextArea
            {...rest}
            {...data}
            status={invalid ? "error" : undefined}
            aria-invalid={invalid ? true : undefined}
        />
    );
}

/**
 * Ant Design's select is not a form control: the browser would post nothing.
 * Hidden inputs carry the value, one per chosen option.
 */
export function Select(props: SelectProps) {
    const {
        id,
        name,
        options,
        multiple = false,
        value,
        allowEmpty = false,
        disabled,
        invalid = false,
        data,
        onChange,
        onBlur
    } = props;

    const values = typeof value === "string" ? (value === "" ? [] : [value]) : value;

    return (
        <>
            <AntSelect<string | string[]>
                {...data}
                id={id}
                mode={multiple ? "multiple" : undefined}
                options={options}
                value={multiple ? values : (values[0] ?? null)}
                allowClear={allowEmpty || multiple}
                disabled={disabled}
                status={invalid ? "error" : undefined}
                aria-invalid={invalid ? true : undefined}
                aria-describedby={props["aria-describedby"]}
                style={{ width: "100%" }}
                optionFilterProp="label"
                onChange={next => onChange(next ?? (multiple ? [] : ""))}
                onBlur={onBlur}
            />
            {!(disabled ?? false) &&
                (multiple ? values : [values[0] ?? ""]).map(entry => (
                    <input key={entry} type="hidden" name={name} value={entry} />
                ))}
        </>
    );
}

export function Checkbox(props: ChoiceInputProps) {
    const { invalid = false, onChange, onBlur, children, ...rest } = props;

    return (
        <AntCheckbox
            {...rest}
            aria-invalid={invalid ? true : undefined}
            onChange={event => onChange?.(event.target.checked)}
            onBlur={onBlur}
        >
            {children}
        </AntCheckbox>
    );
}

export function Radio(props: ChoiceInputProps) {
    const { invalid = false, onChange, onBlur, children, ...rest } = props;

    return (
        <AntRadio
            {...rest}
            aria-invalid={invalid ? true : undefined}
            onChange={event => onChange?.(event.target.checked)}
            onBlur={onBlur}
        >
            {children}
        </AntRadio>
    );
}
