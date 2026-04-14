"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Collapse, Badge } from "react-bootstrap";

const TocSection = ({
    title,
    items = [],
    onClick, // backward compat: onClick(index)
    onItemClick, // preferred: onItemClick(index, item)

    activeIndex = null,
    isActiveHeader = false,
    defaultOpen = false,

    onHeaderClick,
    onToggle,

    // ✅ optional: remember open/close between refresh
    persistKey, // e.g. "toc:webapp:observations"

    // ✅ optional UI
    showCount = true,
    dense = true,
    renderItemIcon, // (item, isActive) => ReactNode
}) => {
    const hasItems = Array.isArray(items) && items.length > 0;
    const [open, setOpen] = useState(defaultOpen);
    const collapseId = useId();

    // ✅ Child active only if list exists + valid index
    const isChildActive = useMemo(() => {
        if (!hasItems) return false;
        return activeIndex !== null && activeIndex !== undefined && activeIndex >= 0;
    }, [hasItems, activeIndex]);

    // ✅ Header active if section active OR any child active
    const headerActive = useMemo(() => {
        return Boolean(isActiveHeader) || isChildActive;
    }, [isActiveHeader, isChildActive]);

    // ✅ Load persisted open state
    useEffect(() => {
        if (!persistKey) return;
        try {
            const raw = localStorage.getItem(persistKey);
            if (raw === "1") setOpen(true);
            if (raw === "0") setOpen(false);
        } catch { }
    }, [persistKey]);

    // ✅ Persist open state
    useEffect(() => {
        if (!persistKey) return;
        try {
            localStorage.setItem(persistKey, open ? "1" : "0");
        } catch { }
    }, [persistKey, open]);

    // ✅ Auto-open if child becomes active
    useEffect(() => {
        if (hasItems && isChildActive) setOpen(true);
    }, [hasItems, isChildActive]);

    const primaryTint = "rgba(var(--bs-primary-rgb), 0.08)";
    const primaryBorder = "rgba(var(--bs-primary-rgb), 0.45)";

    const toggle = () => {
        if (!hasItems) {
            if (typeof onHeaderClick === "function") onHeaderClick();
            return;
        }
        setOpen((v) => {
            const next = !v;
            if (typeof onToggle === "function") onToggle(next);
            return next;
        });
        if (typeof onHeaderClick === "function") onHeaderClick();
    };

    const onItem = (index, item) => {
        if (typeof onItemClick === "function") onItemClick(index, item);
        else if (typeof onClick === "function") onClick(index); // backward compat
    };

    return (
        <div className="mb-2">
            {/* HEADER */}
            <button
                type="button"
                className="w-100 d-flex justify-content-between align-items-center text-start"
                aria-expanded={open}
                aria-controls={collapseId}
                onClick={toggle}
                style={{
                    borderRadius: 8,
                    padding: dense ? "5px 7px" : "7px 9px",
                    border: headerActive ? `1px solid ${primaryBorder}` : "1px solid #e9ecef",
                    background: headerActive ? primaryTint : "#ffffff",
                    color: headerActive ? "var(--bs-primary)" : "#212529",
                    fontWeight: 700,
                    fontSize: dense ? 10 : 11,
                    outline: "none",
                    transition: "all 160ms ease",
                    boxShadow: headerActive ? "0 8px 18px rgba(0,0,0,0.06)" : "none",
                }}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggle();
                    }
                }}
            >
                <span className="d-flex align-items-center gap-2" style={{ letterSpacing: "0.2px" }}>
                    <span className="text-truncate" style={{ maxWidth: 190 }}>
                        {title}
                    </span>
                    {showCount && hasItems && (
                        <Badge bg={headerActive ? "primary" : "secondary"} pill style={{ fontSize: 10 }}>
                            {items.length}
                        </Badge>
                    )}
                </span>

                <span
                    style={{
                        fontSize: 10,
                        opacity: hasItems ? 0.8 : 0.35,
                        userSelect: "none",
                        transform: open ? "rotate(0deg)" : "rotate(-90deg)",
                        transition: "transform 160ms ease",
                    }}
                    aria-hidden="true"
                >
                    ▾
                </span>
            </button>

            {/* SUB ITEMS */}
            {hasItems && (
                <Collapse in={open}>
                    <div id={collapseId} className="mt-1">
                        <div
                            style={{
                                marginLeft: 10,
                                borderLeft: "2px solid #f1f3f5",
                                paddingLeft: 10,
                            }}
                        >
                            {items.map((item, index) => {
                                const isActive = activeIndex === index;

                                return (
                                    <button
                                        key={item?.id ?? index}
                                        type="button"
                                        onClick={() => onItem(index, item)}
                                        className="w-100 text-start"
                                        style={{
                                            borderRadius: 6,
                                            border: isActive ? `1px solid ${primaryBorder}` : "1px solid transparent",
                                            background: isActive ? primaryTint : "transparent",
                                            padding: "4px 6px",
                                            marginBottom: 2,
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 5,
                                            color: isActive ? "var(--bs-primary)" : "#343a40",
                                            fontWeight: isActive ? 700 : 600,
                                            fontSize: 9,
                                            outline: "none",
                                            transition: "all 140ms ease",
                                        }}
                                        title={item?.label}
                                    >
                                        {/* icon / dot */}
                                        {typeof renderItemIcon === "function" ? (
                                            renderItemIcon(item, isActive)
                                        ) : (
                                            <span
                                                style={{
                                                    width: 7,
                                                    height: 7,
                                                    borderRadius: "50%",
                                                    background: isActive ? "var(--bs-primary)" : "#cbd5e1",
                                                    flex: "0 0 auto",
                                                }}
                                            />
                                        )}

                                        <span className="text-truncate">{item?.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </Collapse>
            )}
        </div>
    );
};

export default TocSection;