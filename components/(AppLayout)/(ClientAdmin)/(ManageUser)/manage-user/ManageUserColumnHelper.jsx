import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge"
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button"
import SpkTooltips from "@/shared/@spk-reusable-components/reusable-uielements/spk-tooltips"
import { createColumnHelper } from "@tanstack/react-table"

const columnHelper = createColumnHelper()

export const getUserColumns = (onView, onDelete) => [

    // ✅ SERIAL NUMBER
    columnHelper.display({
        id: "sno",
        header: "S.No",
        cell: ({ row }) => row.index + 1,
    }),

    // ✅ USER NAME
    columnHelper.display({
        id: "user",
        header: "User",
        cell: ({ row }) => {
            const user = row.original
            const fullName = `${user.firstName || ""} ${user.lastName || ""}`

            const initials = fullName
                ?.split(" ")
                .map(word => word[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)

            return (
                <div className="d-flex align-items-center">
                    <div
                        className="rounded-circle d-flex align-items-center justify-content-center me-2 border border-dark text-dark"
                        style={{
                            width: "18px",
                            height: "18px",
                            fontSize: "8px"
                        }}
                    >
                        {initials}
                    </div>

                    <span>{fullName}</span>
                </div>
            )
        }
    }),

    columnHelper.accessor("ssoId", {
        header: "SSO ID",
    }),
    // ✅ EMAIL
    columnHelper.accessor("email", {
        header: "Email",
    }),

    // ✅ CLIENT NAME
    columnHelper.accessor("clientName", {
        header: "Client",
        cell: ({ getValue }) => getValue() || "-"
    }),

    // ✅ DEPARTMENT
    columnHelper.display({
        id: "department",
        header: "Department",
        cell: ({ row }) =>
            row.original?.department?.departmentName || "-"
    }),

    // ✅ ROLE (FROM roles ARRAY)
    {
        accessorKey: "roles",
        header: "Role",
        cell: ({ row }) => {
            const role = row.original.roles?.[0] || "";
            const isAdmin = role === "CLIENT_ADMIN";

            return (
                <SpkBadge
                    variant=""
                    Customclass={`border border-${isAdmin ? "primary" : "info"
                        } text-${isAdmin ? "primary" : "info"} rounded-pill px-2 py-1 fs-12`}
                >
                    {role}
                </SpkBadge>
            );
        },
    },
    // ✅ STATUS
    {
        accessorKey: "profileStatus",
        header: "Status",
        cell: ({ row }) => {
            const isActive = row.original.profileStatus === "active";

            return (
                <SpkBadge
                    variant=""
                    Customclass={`border border-${isActive ? "success" : "danger"
                        } text-${isActive ? "success" : "danger"} rounded-pill px-2 py-1 fs-12 text-capitalize`}
                >
                    {row.original.profileStatus}
                </SpkBadge>
            );
        },
    },

    // ✅ CREATED DATE
    columnHelper.accessor("createdAt", {
        header: "Created On",
        cell: ({ getValue }) => {
            const value = getValue()
            if (!value) return "-"

            const date = new Date(value)
            return date.toLocaleDateString("en-GB")
        }
    }),

    // ✅ ACTIONS
    columnHelper.display({
        id: "action",
        header: "Action",
        enableSorting: false,
        cell: ({ row }) => {
            const user = row.original

            return (
                <div className="d-flex gap-2 justify-content-center">

                    <SpkTooltips placement="top" title="View / Edit">
                        <SpkButton
                            Buttonvariant="secondary-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => onView?.(user)}
                        >
                            <i className="ri-eye-line"></i>
                        </SpkButton>
                    </SpkTooltips>

                    <SpkTooltips placement="top" title="Delete">
                        <SpkButton
                            Buttonvariant="danger-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => onDelete?.(user)}
                        >
                            <i className="ri-delete-bin-line"></i>
                        </SpkButton>
                    </SpkTooltips>

                </div>
            )
        }
    })
]