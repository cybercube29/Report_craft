"use client";

import React, { useEffect } from "react";
import ReactTable from "@/components/shared/react-table/ReactTable";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";
import { createColumnHelper } from "@tanstack/react-table";
import { useDispatch, useSelector } from "react-redux";
import { getClientsOverview } from "@/shared/redux/clientOverviewDetails/thunk";
import { Spinner } from "react-bootstrap";

export default function ClientListTable() {
    const dispatch = useDispatch();

    const { data, isLoaded, isLoading, isError } = useSelector(
        (state) => state.ClientOverview
    );

    useEffect(() => {
        if (!isLoaded && !isLoading) {
            dispatch(getClientsOverview());
        }
    }, [dispatch, isLoaded, isLoading]);


    const columnHelper = createColumnHelper();

    // ✅ API response ke according columns fix
    const columns = [
        columnHelper.display({
            id: "sno",
            header: "S.No",
            cell: ({ row }) => row.index + 1,
        }),
        columnHelper.accessor("companyName", {
            header: "Client Name",
            cell: (info) => (
                <p className="fs-13 mb-0">{info.getValue()}</p>
            ),
        }),

        columnHelper.accessor("email", {
            header: "Client Email",
            cell: (info) => (
                <p className="fs-13 mb-0">{info.getValue()}</p>
            ),
        }),

        columnHelper.accessor("totalFrameworkCount", {
            header: "Total Framework",
            cell: (info) => (
                <p className="fs-13 mb-0 text-center">{info.getValue()}</p>
            ),
        }),

        columnHelper.accessor("userCount", {
            header: "Total Users",
            cell: (info) => (
                <p className="fs-13 mb-0 text-center">{info.getValue()}</p>
            ),
        }),

        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const isActive = row.original.status === "active";

                return (
                    <SpkBadge
                        variant=""
                        Customclass={`border border-${isActive ? "success" : "danger"
                            } text-${isActive ? "success" : "danger"
                            } rounded-pill px-2 py-1 fs-12 text-capitalize`}
                    >
                        {row.original.status}
                    </SpkBadge>
                );
            }
        },

        columnHelper.accessor("latestFrameworkEndDate", {
            header: "Last Active",
            cell: (info) => (
                <p className="fs-13 mb-0 text-center text-muted">
                    {info.getValue() || "-"}
                </p>
            ),
        }),
    ];


    if (isLoading) {
        return <div className="text-center mt-5"><Spinner /></div>;
    }

    if (isError) {
        return <div className="text-danger text-center mt-5">Error ❌</div>;
    }

    return (
        <ReactTable
            title={"Client List"}
            data={data}
            columns={columns}
        />
    );
}