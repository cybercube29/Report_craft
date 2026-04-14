"use client";
import { Card, Button } from "react-bootstrap";

const CommonSectionWrapper = ({
    title,
    items,
    renderItem,
    onAdd,
    addLabel = "Add New"
}) => {
    return (
        <Card className="shadow-sm border-0 mb-4">
            <Card.Header className="d-flex justify-content-between align-items-center bg-primary text-white">
                <h5 className="mb-0">{title}</h5>
                {onAdd && (
                    <Button size="sm" variant="light" onClick={onAdd}>
                        + {addLabel}
                    </Button>
                )}
            </Card.Header>

            <Card.Body>
                {items?.length === 0 ? (
                    <div className="text-muted text-center py-4">
                        No data added yet
                    </div>
                ) : (
                    items.map((item, index) =>
                        renderItem(item, index)
                    )
                )}
            </Card.Body>
        </Card>
    );
};

export default CommonSectionWrapper;