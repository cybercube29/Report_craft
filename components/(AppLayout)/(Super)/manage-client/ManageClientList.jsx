"use client";

import React, { useState, useEffect } from "react";
import ReactTable from "@/components/shared/react-table/ReactTable";
import { createColumnHelper } from "@tanstack/react-table";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";
import { Button, Spinner, Modal } from "react-bootstrap";
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button";
import SpkTooltips from "@/shared/@spk-reusable-components/reusable-uielements/spk-tooltips";
import SpkToast from "@/shared/@spk-reusable-components/reusable-uielements/spk-toast";
import ClientViewCanvas from "./ClientViewCanvas";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { getClientsOverview } from "@/shared/redux/clientOverviewDetails/thunk";
import {
    getClientById,
    deleteClientById,
} from "@/shared/redux/clientDetails/thunk";
import DeleteConfirmModal from "@/components/shared/common/DeleteConfirmModal";
import Loader from "@/shared/layouts-components/loader/loader";

const ManageClientList = () => {
    const [showCanvas, setShowCanvas] = useState(false);
    const [selectedClient, setSelectedClient] = useState(null);

    // 🔥 DELETE MODAL (Xintra style)
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedClientToDelete, setSelectedClientToDelete] = useState(null);

    // 🔥 TOAST
    const [showToast, setShowToast] = useState(false);
    const [toastMsg, setToastMsg] = useState("");
    const [toastTitle, setToastTitle] = useState("Xintra");

    const dispatch = useDispatch();

    const { data, isLoaded, isLoading, isError } = useSelector(
        (state) => state.ClientOverview
    );
    useEffect(() => {
        if (!isLoaded && !isLoading) {
            dispatch(getClientsOverview());
        }
    }, [dispatch, isLoaded, isLoading]);

    // ✅ VIEW
    const handleViewAsset = (client) => {
        setSelectedClient(client);
        dispatch(getClientById(client.clientId));
        setShowCanvas(true);
    };

    // 🔥 OPEN MODAL
    const handleDeleteClick = (client) => {
        setSelectedClientToDelete(client);
        setShowDeleteModal(true);
    };

    const columnHelper = createColumnHelper();

    const columns = [
        columnHelper.display({
            id: "sno",
            header: "S.No",
            cell: ({ row }) => row.index + 1,
        }),
        columnHelper.accessor("companyName", {
            header: "Client Name",
        }),
        columnHelper.accessor("ssoId", {
            header: "SSO ID",
        }),
        columnHelper.accessor("email", {
            header: "Client Email",
        }),
        columnHelper.accessor("totalFrameworkCount", {
            header: "Total FrameWork",
        }),
        columnHelper.accessor("userCount", {
            header: "Total Users",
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
                            } text-${isActive ? "success" : "danger"} rounded-pill px-2 py-1 fs-12 text-capitalize`}
                    >
                        {row.original.status}
                    </SpkBadge>
                );
            },
        },
        columnHelper.display({
            id: "action",
            header: "Action",
            cell: ({ row }) => {
                const client = row.original;
                return (
                    <div className="btn-list">
                        <SpkTooltips title="View/Edit">
                            <SpkButton
                                Buttonvariant="secondary-light"
                                Size="sm"
                                Customclass="btn-icon rounded-pill"
                                onClick={() => handleViewAsset(client)}
                            >
                                <i className="ri-eye-line"></i>
                            </SpkButton>
                        </SpkTooltips>

                        <SpkTooltips title="Delete">
                            <SpkButton
                                Buttonvariant="danger-light"
                                Size="sm"
                                Customclass="btn-icon rounded-pill"
                                onClick={() => handleDeleteClick(client)}
                            >
                                <i className="ri-delete-bin-line"></i>
                            </SpkButton>
                        </SpkTooltips>
                    </div>
                );
            },
        }),
    ];

    // ✅ LOADER (REPLACE SPINNER)
    if (isLoading && data.length === 0) {
        return <Loader />;
    }

    return (
        <>
            <ReactTable
                title="Client List"
                data={data}
                columns={columns}
                tableAction={
                    <Link href="/manage-client/create">
                        <Button size="sm">Add Client</Button>
                    </Link>
                }
            />

            <ClientViewCanvas
                show={showCanvas}
                onClose={() => setShowCanvas(false)}
                client={selectedClient}
            />

            <DeleteConfirmModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}

                deleteFn={(id) => dispatch(deleteClientById(id)).unwrap()} // 🔥 redux call
                itemId={selectedClientToDelete?.clientId}
                itemName={selectedClientToDelete?.companyName}

                title="Delete Client"

                onSuccess={() => {
                    setToastTitle("Success");
                    setToastMsg("Client deleted successfully 🗑️");
                    setShowToast(true);

                    dispatch(getClientsOverview());
                }}
            />

            {/* 🔥 TOP TOAST */}
            <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999 }}>
                <SpkToast
                    ToastHeader={true}
                    show={showToast}
                    onClose={() => setShowToast(false)}
                    toastClass="fade show shadow-lg"
                    headerClass="text-default"
                    title={toastTitle}
                    timestamp="Just now"
                    message={toastMsg}
                />
            </div>

        </>
    );
};

export default ManageClientList;