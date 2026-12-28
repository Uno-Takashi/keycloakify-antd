import { Descriptions, Typography } from "antd";
import type { DescriptionListProps, ItemListProps } from "../../src/login/ui-contract";

export function DescriptionList(props: DescriptionListProps) {
    const { id, items } = props;

    return (
        <Descriptions
            id={id}
            column={1}
            size="small"
            bordered
            items={items.map(({ key, term, description, descriptionId }) => ({
                key,
                label: term,
                children: <span id={descriptionId}>{description}</span>
            }))}
        />
    );
}

export function ItemList(props: ItemListProps) {
    const { id, ordered = false, plain = false, className, items } = props;

    const ListTag = ordered ? "ol" : "ul";

    return (
        <Typography>
            <ListTag
                id={id}
                className={["kc-list", plain && "kc-list--plain", className].filter(Boolean).join(" ")}
            >
                {items.map(({ key, id: itemId, content }) => (
                    <li key={key} id={itemId}>
                        {content}
                    </li>
                ))}
            </ListTag>
        </Typography>
    );
}
