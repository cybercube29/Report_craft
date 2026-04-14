"use client";

import { Table, Spinner } from "react-bootstrap";

const normalizeColumns = (columns) => {
    if (!Array.isArray(columns)) return [];
    return columns.map((c) => {
        if (typeof c === "string") return { header: c };
        return {
            header: c?.header ?? "",
            width: c?.width,
            align: c?.align,
            className: c?.className,
        };
    });
};

const DynamicTable = ({
    columns,
    data,
    renderRow, // keep your custom row renderer
    loading = false,
    emptyMessage = "No records found.",
    stickyHeader = false,
    maxBodyHeight, // e.g. 520 or "70vh"
}) => {
    const safeColumns = normalizeColumns(columns);
    const safeData = Array.isArray(data) ? data : [];

    const bodyHeight = typeof maxBodyHeight === "number" ? `${maxBodyHeight}px` : maxBodyHeight;

    return (
        <div
            style={
                bodyHeight
                    ? {
                        maxHeight: bodyHeight,
                        overflow: "auto",
                        borderRadius: 12,
                        border: "1px solid #eef2f6",
                    }
                    : undefined
            }
        >
            <Table bordered hover responsive className="align-middle mb-0">
                <thead className="table-light" style={stickyHeader ? { position: "sticky", top: 0, zIndex: 2 } : undefined}>
                    <tr>
                        {safeColumns.map((col, i) => (
                            <th
                                key={i}
                                className={col.className}
                                style={{
                                    width: col.width,
                                    textAlign: col.align,
                                    fontSize: 12,
                                    fontWeight: 800,
                                    letterSpacing: "0.2px",
                                }}
                            >
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={Math.max(safeColumns.length, 1)} className="text-center py-4">
                                <Spinner size="sm" className="me-2" />
                                Loading...
                            </td>
                        </tr>
                    ) : safeData.length === 0 ? (
                        <tr>
                            <td colSpan={Math.max(safeColumns.length, 1)} className="text-center py-4 text-muted">
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        safeData.map((item, index) => renderRow(item, index))
                    )}
                </tbody>
            </Table>
        </div>
    );
};

export default DynamicTable;