import {
    ApartmentOutlined,
    CheckOutlined,
    CloseOutlined,
    CopyOutlined,
    DownloadOutlined,
    ExportOutlined,
    EyeInvisibleOutlined,
    EyeOutlined,
    GlobalOutlined,
    KeyOutlined,
    LaptopOutlined,
    LockOutlined,
    MailOutlined,
    MobileOutlined,
    MoonOutlined,
    PrinterOutlined,
    RightOutlined,
    SafetyOutlined,
    SunOutlined,
    UndoOutlined,
    UserOutlined
} from "@ant-design/icons";
import type { ComponentType, CSSProperties } from "react";
import type { IconName, IconProps } from "../../src/login/ui-contract";

const icons: Record<IconName, ComponentType<{ style?: CSSProperties; "aria-hidden"?: boolean }>> = {
    check: CheckOutlined,
    chevronRight: RightOutlined,
    close: CloseOutlined,
    copy: CopyOutlined,
    device: LaptopOutlined,
    download: DownloadOutlined,
    external: ExportOutlined,
    eye: EyeOutlined,
    eyeOff: EyeInvisibleOutlined,
    globe: GlobalOutlined,
    key: KeyOutlined,
    lock: LockOutlined,
    mail: MailOutlined,
    moon: MoonOutlined,
    organization: ApartmentOutlined,
    phone: MobileOutlined,
    print: PrinterOutlined,
    restart: UndoOutlined,
    shield: SafetyOutlined,
    sun: SunOutlined,
    user: UserOutlined
};

/** Icons are decoration: the text or the accessible name beside them carries the meaning. */
export function Icon(props: IconProps) {
    const { name, size } = props;

    const AntIcon = icons[name];

    return <AntIcon aria-hidden style={size === undefined ? undefined : { fontSize: size }} />;
}
