import {
    Button as AntButton,
    Checkbox as AntCheckbox,
    Input,
    Radio as AntRadio,
    Select as AntSelect,
    theme,
    Typography
} from "antd";
import type { CheckboxRef } from "antd";
import { useEffect, useId, useRef, useState } from "react";
import type {
    ChoiceInputProps,
    FieldProps,
    PasswordInputProps,
    SelectProps,
    TextareaProps,
    TextInputProps
} from "../../src/login/ui-contract";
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

    // Several controls under one label are a group that the label names.
    const isGroup = htmlFor === undefined && label !== undefined;
    const labelId = useId();

    return (
        <div
            className="kc-field"
            hidden={hidden}
            role={isGroup ? "group" : undefined}
            aria-labelledby={isGroup ? labelId : undefined}
        >
            {label !== undefined && (
                <LabelTag className="kc-field__label" htmlFor={htmlFor} id={isGroup ? labelId : undefined}>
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
                    className="kc-field__message"
                    aria-live="polite"
                    style={{ color: token.colorTextSecondary, marginTop: 0, marginBottom: 4 }}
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
                    className="kc-field__message"
                    aria-live="polite"
                    style={{ color: token.colorTextSecondary }}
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
                    onClick={event => {
                        // Ant Design moves the focus into the field when its frame is clicked;
                        // somebody using the keyboard would lose their place.
                        event.stopPropagation();
                        setIsRevealed(current => !current);
                    }}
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

/**
 * Ant Design reserves `value` for its checkbox groups and warns about it elsewhere,
 * but the browser needs the attribute to post the box: it is set on the element itself.
 */
function useNativeValue(value: string | undefined) {
    const ref = useRef<CheckboxRef>(null);

    useEffect(() => {
        if (value !== undefined) {
            ref.current?.input?.setAttribute("value", value);
        }
    }, [value]);

    return ref;
}

export function Checkbox(props: ChoiceInputProps) {
    const { invalid = false, value, onChange, onBlur, children, ...rest } = props;

    const ref = useNativeValue(value);

    return (
        <AntCheckbox
            {...rest}
            ref={ref}
            aria-invalid={invalid ? true : undefined}
            onChange={event => onChange?.(event.target.checked)}
            onBlur={onBlur}
        >
            {children}
        </AntCheckbox>
    );
}

/**
 * Ant Design keeps the state of a radio in the component. In a group that is only held
 * together by a shared `name`, the browser releases the other radios without telling them,
 * so each radio listens for changes in its group.
 */
export function Radio(props: ChoiceInputProps) {
    const {
        invalid = false,
        value,
        name,
        checked,
        defaultChecked,
        onChange,
        onBlur,
        children,
        ...rest
    } = props;

    const ref = useNativeValue(value);

    const [isCheckedInternally, setIsCheckedInternally] = useState(defaultChecked ?? false);

    const isControlled = checked !== undefined;

    useEffect(() => {
        if (isControlled || name === undefined) {
            return;
        }

        const follow = (event: Event) => {
            const own = ref.current?.input;
            const changed = event.target;

            if (
                own !== null &&
                own !== undefined &&
                changed instanceof HTMLInputElement &&
                changed !== own &&
                changed.type === "radio" &&
                changed.name === name &&
                changed.form === own.form &&
                changed.checked
            ) {
                setIsCheckedInternally(false);
            }
        };

        document.addEventListener("change", follow);

        return () => document.removeEventListener("change", follow);
    }, [isControlled, name, ref]);

    return (
        <AntRadio
            {...rest}
            ref={ref}
            name={name}
            checked={isControlled ? checked : isCheckedInternally}
            aria-invalid={invalid ? true : undefined}
            onChange={event => {
                setIsCheckedInternally(event.target.checked);
                onChange?.(event.target.checked);
            }}
            onBlur={onBlur}
        >
            {children}
        </AntRadio>
    );
}
