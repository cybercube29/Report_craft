import React from "react";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";
import { createColumnHelper } from "@tanstack/react-table";

export const getUserColumns = () => {
    const columnHelper = createColumnHelper();
    const statusColorMap = {
        "Draft": "danger",
        "Inprogress": "dark",
        "Submit For Review": "info",
        "Reviewed": "warning",
        "Approved": "success",
        "Published": "primary",
    };

    return [
        columnHelper.display({
            id: "index",
            header: "S.No",
            cell: ({ row }) => row.index + 1,
        }),
        columnHelper.accessor("projectName", {
            header: "Project Name",
        }),
        // ✅ Company Name
        columnHelper.accessor("customerName", {
            header: "Company Name",
        }),

        // ✅ Report Type
        columnHelper.accessor("reportTemplateName", {
            header: "Report Type",
        }),

        columnHelper.accessor("createdAt", {
            header: "Created On",
            cell: (info) => {
                const value = info.getValue();
                if (!value) return "-";

                return new Date(value).toLocaleDateString("en-GB");
            },
        }),

        // {
        //     accessorKey: "lastUpdated",
        //     header: "Last Updated",
        //     cell: ({ row }) => {
        //         return (
        //             <span className="text-muted">
        //                 {row.original.lastUpdated}
        //             </span>
        //         );
        //     }
        // },
    ];
};