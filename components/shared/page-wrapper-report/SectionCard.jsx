"use client";

import { useId, useState } from "react";
import { Button, Card, Collapse, Spinner } from "react-bootstrap";

const SectionCard = ({
    title,
    children,

    onAdd,
    addLabel = "Add",

    actions, // ✅ right side actions (filters, buttons etc.)

    height, // number | string
    bodyScrollable = true,

    collapsible = false,
    defaultCollapsed = false,

    loading = false,
    subtitle,
}) => {
    const wrapperHeight = typeof height === "number" ? `${height}px` : height;
    const hasHeader = Boolean(title || onAdd || actions || collapsible);
    const [collapsed, setCollapsed] = useState(defaultCollapsed);
    const collapseId = useId();

    return (
        <Card
            className="border-0 shadow-sm"
            style={{
                borderRadius: 14,
                overflow: "hidden",
                height: wrapperHeight,
                border: "1px solid #eef2f6",
            }}
        >
            {hasHeader && (
                <Card.Header
                    className="bg-white"
                    style={{
                        borderBottom: "2px solid #e67e22",   // ✅ orange line (same like earlier)
                        padding: "10px 12px",
                    }}
                >
                    <div className="d-flex align-items-center justify-content-between gap-2">
                        <div className="d-flex flex-column">
                            <div
                                style={{
                                    fontWeight: 900,
                                    fontSize: 15,
                                    letterSpacing: "0.2px",
                                    color: "#e67e22",               // ✅ orange title
                                }}
                            >
                                {title}
                            </div>

                            {subtitle ? (
                                <div className="text-muted" style={{ fontSize: 12 }}>
                                    {subtitle}
                                </div>
                            ) : null}
                        </div>

                        <div className="d-flex align-items-center gap-2">
                            {actions}
                            {onAdd && (
                                <Button size="sm" variant="outline-primary" onClick={onAdd} style={{ borderRadius: 10 }}>
                                    + {addLabel}
                                </Button>
                            )}
                        </div>
                    </div>
                </Card.Header>
            )}

            <Collapse in={!collapsed}>
                <div id={collapseId} style={{ height: hasHeader ? "calc(100% - 54px)" : "100%" }}>
                    <Card.Body
                        style={{
                            height: "100%",
                            overflow: wrapperHeight && bodyScrollable ? "auto" : "visible",
                        }}
                    >
                        {loading ? (
                            <div className="py-4 text-center text-muted">
                                <Spinner size="sm" className="me-2" />
                                Loading...
                            </div>
                        ) : (
                            children
                        )}
                    </Card.Body>
                </div>
            </Collapse>
        </Card>
    );
};

export default SectionCard;