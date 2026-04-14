import { createColumnHelper } from "@tanstack/react-table"
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge"
import SpkTooltips from "@/shared/@spk-reusable-components/reusable-uielements/spk-tooltips"
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button"

const columnHelper = createColumnHelper()

export const getCustomerColumns = (onView, onDelete) => [

    columnHelper.display({
        id: "sno",
        header: "S.No",
        cell: ({ row }) => row.index + 1,
    }),

    // ✅ NAME
    columnHelper.accessor("name", {
        header: "Customer Name",
    }),

    // ✅ INDUSTRY
    columnHelper.accessor("industry", {
        header: "Industry",
    }),

    // ✅ ASSIGNEE
    columnHelper.accessor("assigneeName", {
        header: "Assignee",
        cell: ({ row }) => {
            const name = row.original.assigneeName || "-";

            const initials = name
                ?.split(" ")
                .map(word => word[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);

            return (
                <div className="d-flex align-items-center">
                    <div
                        className="rounded-circle d-flex align-items-center justify-content-center me-2 border border-dark text-dark"
                        style={{
                            width: "20px",
                            height: "20px",
                            fontSize: "8px"
                        }}
                    >
                        {initials}
                    </div>

                    <span>{name}</span>
                </div>
            );
        }
    }),
    // ✅ EMAIL
    columnHelper.accessor("email", {
        header: "Email",
    }),

    // ✅ STATUS (fallback safe)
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

    // ✅ CREATED DATE
    columnHelper.accessor("createdAt", {
        header: "Created On",
        cell: ({ row }) => {
            const value = row.original.createdAt;

            if (!value) return "-";

            const date = new Date(value);

            return date.toLocaleDateString("en-GB");
        }
    }),

    // ✅ ACTIONS
    columnHelper.display({
        id: "action",
        header: "Action",
        enableSorting: false,
        cell: ({ row }) => {
            const customer = row.original;

            return (
                <div className="d-flex gap-2 justify-content-center">

                    {/* VIEW */}
                    <SpkTooltips placement="top" title="View">
                        <SpkButton
                            Buttonvariant="secondary-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => {
                                console.log("VIEW CLICK", customer);
                                onView?.(customer);
                            }}
                        >
                            <i className="ri-eye-line"></i>
                        </SpkButton>
                    </SpkTooltips>

                    {/* DELETE */}
                    <SpkTooltips placement="top" title="Delete">
                        <SpkButton
                            Buttonvariant="danger-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => {
                                console.log("DELETE CLICK", customer);
                                onDelete?.(customer);
                            }}
                        >
                            <i className="ri-delete-bin-line"></i>
                        </SpkButton>
                    </SpkTooltips>

                </div>
            )
        }
    })
]