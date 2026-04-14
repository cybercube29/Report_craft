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

export const getMyProjectColumns = ({
    handleViewProject,
    handleEditClick,
    handleDeleteProject,
    handleCreateReport,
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
        // {
        //     id: "version",
        //     header: "Version",
        //     cell: ({ row }) => {
        //         const versions = row.original.versions || [];

        //         const latestVersion =
        //             versions.find(v => v.isLatest) || versions[versions.length - 1];

        //         const versionNumber = latestVersion?.versionNumber;

        //         let color = "secondary";

        //         // 🎯 version based color
        //         if (versionNumber === 1) color = "primary";       // Initial
        //         else if (versionNumber === 1.2) color = "info";     // Q2
        //         else if (versionNumber === 1.3) color = "warning";  // Q3
        //         else if (versionNumber >= 1.4) color = "success";   // Final+

        //         return (
        //             <SpkBadge variant="" Customclass={getBadgeClass(color)}>
        //                 {versionNumber ? `v.${versionNumber}` : "-"}
        //             </SpkBadge>
        //         );
        //     },
        // },

        // ✅ Report Stage
        // {
        //     id: "reportStage",
        //     header: "Report Stage",
        //     cell: ({ row }) => {
        //         const code = row.original.projectCode || "";

        //         let stage = "Initial Report";
        //         let color = "primary";

        //         if (code.includes("Q2")) {
        //             stage = "Revalidation Report 1";
        //             color = "info";
        //         } else if (code.includes("Q3")) {
        //             stage = "Revalidation Report 2";
        //             color = "warning";
        //         } else if (code.includes("Q4")) {
        //             stage = "Final Report";
        //             color = "success";
        //         }

        //         return (
        //             <SpkBadge variant="" Customclass={getBadgeClass(color)}>
        //                 {stage}
        //             </SpkBadge>
        //         );
        //     },
        // },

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

        // ✅ Actions
        columnHelper.display({
            id: "action",
            header: "Action",
            cell: ({ row }) => {
                const project = row.original;

                const canEdit = PermissionEngine.canEditProject(project.status);
                const canCreate = PermissionEngine.canCreateProject();
                const canDelete =
                    PermissionEngine.canCreateProject() &&
                    project.status === "DRAFT";

                // 🔥 IMPORTANT: check version from backend
                const hasVersion = project.versions?.some(v => v.isLatest);

                return (
                    <div className="d-inline-flex align-items-center justify-content-center gap-2">

                        {/* 👁 View */}
                        <SpkTooltips placement="top" title="View Details">
                            <SpkButton
                                Buttonvariant="secondary-light"
                                Size="sm"
                                Customclass="btn-icon rounded-pill"
                                onClick={() => handleViewProject(project)}
                            >
                                <i className="ri-eye-line"></i>
                            </SpkButton>
                        </SpkTooltips>

                        {/* ✏️ EDIT (ONLY IF VERSION EXISTS) */}
                        {canEdit && (
                            <SpkTooltips placement="top" title="Edit Report">
                                <SpkButton
                                    Buttonvariant="primary-light"
                                    Size="sm"
                                    Customclass="btn-icon rounded-pill"
                                    onClick={() => handleEditClick(project)}
                                >
                                    <i className="ri-pencil-line"></i>
                                </SpkButton>
                            </SpkTooltips>
                        )}

                        {/* ➕ CREATE (ONLY IF NO VERSION) */}
                        {/* {canCreate && !hasVersion && (
                            <SpkTooltips placement="top" title="Create Report">
                                <SpkButton
                                    Buttonvariant="success-light"
                                    Size="sm"
                                    Customclass="btn-icon rounded-pill"
                                    onClick={() => handleCreateReport(project)}
                                >
                                    <i className="ri-add-line"></i>
                                </SpkButton>
                            </SpkTooltips>
                        )} */}

                        {/* 🗑 Delete */}
                        {canDelete && (
                            <SpkTooltips placement="top" title="Delete">
                                <SpkButton
                                    Buttonvariant="danger-light"
                                    Size="sm"
                                    Customclass="btn-icon rounded-pill"
                                    onClick={() => handleDeleteProject(project)}
                                >
                                    <i className="ri-delete-bin-line"></i>
                                </SpkButton>
                            </SpkTooltips>
                        )}
                    </div>
                );
            },
        }),
    ];