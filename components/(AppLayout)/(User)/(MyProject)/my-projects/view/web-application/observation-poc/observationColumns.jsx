import { createColumnHelper } from "@tanstack/react-table";
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button";
import SpkTooltips from "@/shared/@spk-reusable-components/reusable-uielements/spk-tooltips";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";

const columnHelper = createColumnHelper();

const getBadgeClass = (color) =>
    `bg-transparent border border-${color} text-${color} 
   rounded-pill px-2 py-1 fs-12 text-capitalize`;

export const getObservationColumns = (handleView, handleDelete) => [


    columnHelper.display({
        id: "index",
        header: "S.no",
        cell: ({ row }) => row.index + 1,
    }),
    columnHelper.accessor("title", { header: "Title" }),
    {
        accessorKey: "severity",
        header: "Severity",
        cell: ({ row }) => {
            const severity = row.original.severity?.toLowerCase().trim() || "-";

            const severityColorMap = {
                low: "success",
                medium: "warning",
                high: "danger",
                critical: "dark",
            };

            const color = severityColorMap[severity] || "secondary";

            return (
                <SpkBadge variant="" Customclass={getBadgeClass(color)}>
                    {severity}
                </SpkBadge>
            );
        },
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.original.status?.toLowerCase().trim() || "-";

            let color = "secondary";

            if (status === "open") color = "danger";
            else if (status === "closed") color = "success";

            return (
                <SpkBadge variant="" Customclass={getBadgeClass(color)}>
                    {status}
                </SpkBadge>
            );
        },
    },

    columnHelper.accessor("cwe", { header: "CWE" }),
    columnHelper.accessor("url", { header: "URL" }),

    columnHelper.display({
        id: "action",
        header: "Action",
        cell: ({ row }) => {
            const item = row.original;
            return (
                <div className="d-inline-flex gap-2">
                    <SpkTooltips title="View/Edit">
                        <SpkButton
                            Buttonvariant="secondary-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => handleView(item, "observation")}
                        >
                            <i className="ri-eye-line"></i>
                        </SpkButton>
                    </SpkTooltips>

                    <SpkTooltips title="Delete">
                        <SpkButton
                            Buttonvariant="danger-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => handleDelete(item, "observation")}
                        >
                            <i className="ri-delete-bin-line"></i>
                        </SpkButton>
                    </SpkTooltips>
                </div>
            );
        },
    }),
];

export const getPOCColumns = (handleView, handleDelete) => [
    columnHelper.display({
        id: "index",
        header: "S.No",
        cell: ({ row }) => row.index + 1,
    }),
    columnHelper.accessor("TITLE", { header: "Title" }),
    columnHelper.accessor("URL", { header: "URL" }),

    columnHelper.display({
        id: "action",
        header: "Action",
        cell: ({ row }) => {
            const item = row.original;
            return (
                <div className="d-inline-flex gap-2">
                    <SpkTooltips title="View/Edit">
                        <SpkButton
                            Buttonvariant="secondary-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => handleView(item, "poc")}
                        >
                            <i className="ri-eye-line"></i>
                        </SpkButton>
                    </SpkTooltips>

                    <SpkTooltips title="Delete">
                        <SpkButton
                            Buttonvariant="danger-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => handleDelete(item, "poc")}
                        >
                            <i className="ri-delete-bin-line"></i>
                        </SpkButton>
                    </SpkTooltips>
                </div>
            );
        },
    }),
];