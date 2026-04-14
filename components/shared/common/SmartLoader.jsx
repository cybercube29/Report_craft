import React, { useMemo } from "react";
import { Button } from "react-bootstrap";

const toReadable = (value) => {
    if (!value) return "";
    return String(value)
        .replace(/[_-]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\b\w/g, (char) => char.toUpperCase());
};

const detectActionText = ({ mode, label, entityName, data }) => {
    if (label) return label;

    const readableEntity = toReadable(entityName || data?.entity || data?.module || data?.type || "data");

    const normalizedMode = String(
        mode ||
        data?.loadingType ||
        data?.action ||
        data?.status ||
        ""
    )
        .toLowerCase()
        .trim();

    if (normalizedMode.includes("save") || normalizedMode.includes("create")) {
        return `Saving ${readableEntity}...`;
    }

    if (normalizedMode.includes("submit")) {
        return `Submitting ${readableEntity}...`;
    }

    if (normalizedMode.includes("update") || normalizedMode.includes("edit")) {
        return `Updating ${readableEntity}...`;
    }

    if (normalizedMode.includes("delete") || normalizedMode.includes("remove")) {
        return `Deleting ${readableEntity}...`;
    }

    if (normalizedMode.includes("upload")) {
        return `Uploading ${readableEntity}...`;
    }

    if (normalizedMode.includes("download")) {
        return `Preparing ${readableEntity}...`;
    }

    if (normalizedMode.includes("sync")) {
        return `Syncing ${readableEntity}...`;
    }

    if (normalizedMode.includes("fetch") || normalizedMode.includes("load") || normalizedMode.includes("get")) {
        return `Loading ${readableEntity}...`;
    }

    if (Array.isArray(data)) {
        return "Loading records...";
    }

    if (data && typeof data === "object") {
        if (data.users) return "Loading users...";
        if (data.projects) return "Loading projects...";
        if (data.tasks) return "Loading tasks...";
        if (data.timesheets) return "Loading timesheets...";
        if (data.invoices) return "Loading invoices...";
        if (data.certificates) return "Loading certificates...";
    }

    return `Loading ${readableEntity}...`;
};

const SmartScreenLoader = ({
    loading = false,
    label,
    mode,
    data,
    entityName,
    backdrop = "rgba(15, 23, 42, 0.65)",
    zIndex = 9999,
    showButtons = true,
}) => {
    const message = useMemo(
        () => detectActionText({ mode, label, entityName, data }),
        [mode, label, entityName, data]
    );

    if (!loading) return null;

    return (
        <div style={styles.overlay(backdrop, zIndex)}>
            <div style={styles.card}>
                <div className="btn-list d-flex flex-wrap justify-content-center gap-3 mb-3">
                    <Button variant="primary-light" className="btn" type="button" disabled>
                        <span
                            className="spinner-border spinner-border-sm align-middle"
                            role="status"
                            aria-hidden="true"
                        ></span>
                        <span className="visually-hidden">Loading...</span>
                    </Button>

                    <Button variant="primary-light" className="btn px-3" type="button" disabled>
                        <span
                            className="spinner-border spinner-border-sm align-middle me-2"
                            role="status"
                            aria-hidden="true"
                        ></span>
                        {message}
                    </Button>

                    <Button variant="primary-light" className="btn" type="button" disabled>
                        <span
                            className="spinner-grow spinner-grow-sm align-middle"
                            role="status"
                            aria-hidden="true"
                        ></span>
                        <span className="visually-hidden">Loading...</span>
                    </Button>

                    {showButtons &&
                        ["primary", "secondary", "success"].map((color, index) => (
                            <Button
                                variant={color}
                                className="px-3"
                                type="button"
                                disabled
                                key={index}
                            >
                                <span
                                    className="spinner-grow spinner-grow-sm align-middle me-2"
                                    role="status"
                                    aria-hidden="true"
                                ></span>
                                {message}
                            </Button>
                        ))}
                </div>

                <div style={styles.text}>{message}</div>
            </div>
        </div>
    );
};

const styles = {
    overlay: (backdrop, zIndex) => ({
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100vh",
        background: backdrop,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex,
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        padding: "20px",
    }),
    card: {
        minWidth: "320px",
        maxWidth: "700px",
        width: "100%",
        borderRadius: "18px",
        background: "#ffffff",
        padding: "28px 24px",
        boxShadow: "0 15px 50px rgba(0,0,0,0.18)",
        textAlign: "center",
    },
    text: {
        fontSize: "16px",
        fontWeight: 600,
        color: "#1e293b",
    },
};

export default SmartScreenLoader;