"use client";

import React, { useEffect } from "react";
import ReactTable from "@/components/shared/react-table/ReactTable";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";
import { useDispatch, useSelector } from "react-redux";
import { getAllTemplates } from "@/shared/redux/allTemplateList/thunk";
import { createColumnHelper } from "@tanstack/react-table";
import Loader from "@/shared/layouts-components/loader/loader";

export default function TemplateList() {

    const dispatch = useDispatch();

    const { data: templates = [], isLoading } = useSelector(
        (state) => state.AllTemplates
    );

    // ✅ API CALL ONLY ONCE
    useEffect(() => {
        if (!templates.length) {
            dispatch(getAllTemplates());
        }
    }, [dispatch, templates.length]);

    // ✅ FORMAT DATA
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
    ];

    // ✅ LOADER (BEST UX)
    if (isLoading && templates.length === 0) {
        return <Loader />; // 🔥 clean loader
    }

    // ✅ EMPTY STATE
    if (!isLoading && templates.length === 0) {
        return <p className="text-center mt-4">No Templates Found ❌</p>;
    }

    return (
        <ReactTable
            title={"Template List"}
            data={formattedData}
            columns={columns}
        />
    );
}