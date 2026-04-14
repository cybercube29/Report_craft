"use client";

import React, { useEffect, useState } from "react";
import ReactTable from "@/components/shared/react-table/ReactTable";
import { createColumnHelper } from "@tanstack/react-table";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button";
import SpkTooltips from "@/shared/@spk-reusable-components/reusable-uielements/spk-tooltips";
import { Button } from "react-bootstrap";
import Link from "next/link";
import TemplateViewCanvas from "./TemplateViewCanvas";
import DeleteConfirmModal from "@/components/shared/common/DeleteConfirmModal";
import { useDispatch, useSelector } from "react-redux";
import { getAllTemplates } from "@/shared/redux/allTemplateList/thunk";
import { DeleteReportTemplateAPI } from "@/service/api";
import Loader from "@/shared/layouts-components/loader/loader";

const ManageTemplateList = () => {

    const dispatch = useDispatch();

    // ✅ STORE SE DATA
    const { data: templates = [], isLoading, isLoaded } = useSelector(
        (state) => state.AllTemplates
    );

    const [showCanvas, setShowCanvas] = useState(false);
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    // ✅ ONLY DISPATCH (NO API CALL)
    useEffect(() => {
        if (!isLoaded && !isLoading) {
            dispatch(getAllTemplates());
        }
    }, [dispatch, isLoaded, isLoading]);

    // ✅ VIEW
    const handleViewTemplate = (template) => {
        setSelectedTemplate(template);
        setShowCanvas(true);
    };

    const handleDeleteClick = (template) => {
        setSelectedTemplate(template);
        setShowDeleteModal(true);
    };

    // ✅ UPDATE LOCAL UI (optional)
    const handleUpdateTemplate = (updatedTemplate) => {
        dispatch(getAllTemplates());
    };

    const handleDeleteTemplate = async (templateId) => {
        try {
            await DeleteReportTemplateAPI(templateId);
        } catch (error) {
            console.error("Failed to delete template", error);
            throw error;
        }
    };


    const getTypeBadgeColor = (type) => {
        switch (type) {
            case "VAPT": return "primary";
            case "PCI_DSS": return "success";
            case "ISO_27001": return "warning";
            case "SOC2": return "info";
            case "GDPR": return "danger";
            default: return "secondary";
        }
    };

    const formattedData = templates.map((item) => ({
        id: item.id,
        name: item.templateName,
        version: item.formId,
        type: item.templateType,
        description: item.description,
        status: item.status,
        created: item.createdAt
            ? new Date(item.createdAt).toLocaleDateString("en-GB")
            : "-",
    }));

    const columnHelper = createColumnHelper();

    const columns = [
        columnHelper.display({
            id: "sno",
            header: "S.No",
            cell: ({ row }) => row.index + 1,
        }),
        columnHelper.accessor("name", { header: "Name" }),



        // 🔢 VERSION (optional same style)
        columnHelper.accessor("version", {
            header: "Version",
            cell: ({ row }) => (
                <SpkBadge
                    variant=""
                    Customclass="border border-info text-info rounded-pill px-2 py-1 fs-12"
                >
                    {row.original.version}
                </SpkBadge>
            ),
        }),

        // 📂 TYPE
        columnHelper.accessor("type", {
            header: "Type",
            cell: ({ row }) => {
                const color = getTypeBadgeColor(row.original.type);

                return (
                    <SpkBadge
                        variant=""
                        Customclass={`border border-${color} text-${color} rounded-pill px-2 py-1 fs-12 text-capitalize`}
                    >
                        {row.original.type}
                    </SpkBadge>
                );
            },
        }),

        // ✅ STATUS
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.original.status?.toLowerCase()?.trim();

                const color = status === "active" ? "success" : "danger";

                return (
                    <SpkBadge
                        variant=""
                        Customclass={`border border-${color}
                text-${color}
                rounded-pill px-2 py-1 fs-12 text-capitalize`}
                    >
                        {status}
                    </SpkBadge>
                );
            },
        },

        columnHelper.accessor("description", { header: "Description" }),
        columnHelper.accessor("created", { header: "Created" }),

        columnHelper.display({
            id: "action",
            header: "Action",
            cell: ({ row }) => {
                const template = row.original;

                return (
                    <div className="btn-list">
                        <SpkButton
                            Buttonvariant="secondary-light"
                            Size="sm"
                            Customclass="btn-icon rounded-pill"
                            onClick={() => handleViewTemplate(template)}
                        >
                            <i className="ri-eye-line"></i>
                        </SpkButton>

                        <SpkTooltips placement="top" title="Delete">
                            <SpkButton
                                Buttonvariant="danger-light"
                                Size="sm"
                                Customclass="btn-icon rounded-pill"
                                onClick={() => handleDeleteClick(template)}
                            >
                                <i className="ri-delete-bin-line"></i>
                            </SpkButton>
                        </SpkTooltips>
                    </div>
                );
            },
        }),
    ];

    if (isLoading && formattedData.length === 0) {
        return <Loader />;
    }

    return (
        <>
            <ReactTable
                title={"Template List"}
                data={formattedData}
                columns={columns}
                tableAction={
                    <Link href="/manage-template/create">
                        <Button size="sm">Add Template</Button>
                    </Link>
                }
            />

            <TemplateViewCanvas
                show={showCanvas}
                onClose={() => setShowCanvas(false)}
                template={selectedTemplate}
                onUpdate={handleUpdateTemplate}
            />

            <DeleteConfirmModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                deleteFn={handleDeleteTemplate}
                itemId={selectedTemplate?.id}
                itemName={selectedTemplate?.name}
                onSuccess={() => {
                    dispatch(getAllTemplates());
                }}
                title="Delete Template"
            />
        </>
    );
};

export default ManageTemplateList;