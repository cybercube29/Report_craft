import { createColumnHelper } from "@tanstack/react-table"
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge"
import SpkTooltips from "@/shared/@spk-reusable-components/reusable-uielements/spk-tooltips"
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button"

const columnHelper = createColumnHelper()

export const getDepartmentColumns = (onView, onDelete) => [

    // ✅ SERIAL NUMBER
    columnHelper.display({
        id: "sno",
        header: "S.No",
        cell: ({ row }) => row.index + 1,
    }),

    columnHelper.accessor("departmentName", {
        header: "Department Name",
    }),


    // columnHelper.accessor("totalUsers", {
    //     header: "Total Users",
    // }),

    // {
    //     accessorKey: "status",
    //     header: "Status",
    //     cell: ({ row }) => {
    //         const status = row.original.status?.toLowerCase().trim();
    //         const isActive = status === "active";

    //         return (
    //             <SpkBadge
    //                 variant=""
    //                 Customclass={`border border-${isActive ? "success" : "danger"}
    //             text-${isActive ? "success" : "danger"}
    //             rounded-pill px-2 py-1 fs-12 text-capitalize`}
    //             >
    //                 {status}
    //             </SpkBadge>
    //         );
    //     },
    // },

    columnHelper.accessor("createdAt", {
        header: "Created On",
        cell: (info) => {
            const value = info.getValue();

            if (!value) return "-";

            const date = new Date(value);

            return date.toLocaleDateString("en-GB");
            // 👉 output: 19/03/2026
        },
    }),

    columnHelper.display({
        id: "action",
        header: "Action",
        enableSorting: false,
        cell: ({ row }) => {
            const dept = row.original

            return (
                <div className="d-flex gap-2 justify-content-center">

                    <SpkTooltips placement="top" title="View / Edit">
                        <SpkButton
                            Buttonvariant="secondary-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => onView?.(dept)}
                        >
                            <i className="ri-eye-line"></i>
                        </SpkButton>
                    </SpkTooltips>

                    <SpkTooltips placement="top" title="Delete">
                        <SpkButton
                            Buttonvariant="danger-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => onDelete?.(dept)}
                        >
                            <i className="ri-delete-bin-line"></i>
                        </SpkButton>
                    </SpkTooltips>

                </div>
            )
        }
    })
]
