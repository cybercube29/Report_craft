"use client";

import React from "react";
import Link from "next/link";
import { createColumnHelper } from "@tanstack/react-table";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button";
import SpkTooltips from "@/shared/@spk-reusable-components/reusable-uielements/spk-tooltips";
import { PermissionEngine } from "@/access-control/permissionEngine";

const columnHelper = createColumnHelper();

// 🔥 IMPORTANT (MISSING THA)
const getBadgeClass = (color) =>
    `bg-transparent border border-${color} text-${color} 
   rounded-pill px-2 py-1 fs-12 text-capitalize`;

export const getMyClientColumns = ({
    handleViewProject,
}) => [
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

        // ✅ Version
        {
            id: "version",
            header: "Version",
            cell: ({ row }) => {
                const versions = row.original.versions || [];

                const latestVersion =
                    versions.find(v => v.isLatest) || versions[versions.length - 1];

                const versionNumber = latestVersion?.versionNumber;

                let color = "secondary";

                // 🎯 version based color
                if (versionNumber === 1) color = "primary";       // Initial
                else if (versionNumber === 1.2) color = "info";     // Q2
                else if (versionNumber === 1.3) color = "warning";  // Q3
                else if (versionNumber >= 1.4) color = "success";   // Final+

                return (
                    <SpkBadge variant="" Customclass={getBadgeClass(color)}>
                        {versionNumber ? `v.${versionNumber}` : "-"}
                    </SpkBadge>
                );
            },
        },

        // ✅ Report Stage
        {
            id: "reportStage",
            header: "Report Stage",
            cell: ({ row }) => {
                const code = row.original.projectCode || "";

                let stage = "Initial Report";
                let color = "primary";

                if (code.includes("Q2")) {
                    stage = "Revalidation Report 1";
                    color = "info";
                } else if (code.includes("Q3")) {
                    stage = "Revalidation Report 2";
                    color = "warning";
                } else if (code.includes("Q4")) {
                    stage = "Final Report";
                    color = "success";
                }

                return (
                    <SpkBadge variant="" Customclass={getBadgeClass(color)}>
                        {stage}
                    </SpkBadge>
                );
            },
        },

        // ✅ Status
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.original.status?.toLowerCase().trim() || "-";

                let color = "secondary";

                if (status === "draft") color = "danger";
                else if (status === "inprogress") color = "dark";
                else if (status === "submit_for_review") color = "info";
                else if (status === "reviewed") color = "warning";
                else if (status === "approved") color = "success";
                else if (status === "published") color = "primary";

                return (
                    <SpkBadge variant="" Customclass={getBadgeClass(color)}>
                        {status}
                    </SpkBadge>
                );
            },
        },

        // ✅ Created On
        columnHelper.accessor("createdAt", {
            header: "Created On",
            cell: (info) => {
                const value = info.getValue();
                if (!value) return "-";

                return new Date(value).toLocaleDateString("en-GB");
            },
        }),


    ];