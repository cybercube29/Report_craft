"use client"

import ReactTable from "@/components/shared/react-table/ReactTable"
import { useEffect, useState } from "react"
import { Button } from "react-bootstrap"
import ManageCustomerCanvas from "./ManageCustomerCanvas"
import { getCustomerColumns } from "./ManageCustomerColumnHelper"
import Link from "next/link"
import { useDispatch, useSelector } from "react-redux"
import { getAllCustomers } from "@/shared/redux/allClientCustomerList/thunk"
import DeleteConfirmModal from "@/components/shared/common/DeleteConfirmModal"
import { DeleteCustomerAPI } from "@/service/api";
import Loader from "@/shared/layouts-components/loader/loader"

const ManageCustomerList = () => {

    const dispatch = useDispatch();

    const { data: customerData = [], isLoading, isLoaded } = useSelector(
        (state) => state.AllClientCustomers
    );

    useEffect(() => {
        if (isLoaded) return; // ✅ already data hai → skip API

        dispatch(getAllCustomers());
    }, [dispatch, isLoaded]);

    const [showCanvas, setShowCanvas] = useState(false)
    const [canvasType, setCanvasType] = useState("view")
    const [selectedCustomer, setSelectedCustomer] = useState({})

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteCustomer, setDeleteCustomer] = useState(null);

    /* ================= HANDLERS ================= */

    const handleViewCustomer = (customer) => {
        setCanvasType("view")
        setSelectedCustomer(customer)
        setShowCanvas(true)
    }

    const handleDeleteCustomer = (customer) => {
        console.log("🔥 DELETE CLICK:", customer);
        setDeleteCustomer(customer);
        setShowDeleteModal(true);
    };

    const refreshCustomers = () => {
        dispatch(getAllCustomers());
    };

    const tableAction = (
        <div className="d-flex justify-content-end">
            <Link href="/manage-customer/create">
                <Button size="sm">
                    <i className="ri-add-line me-1"></i>
                    Add Customer
                </Button>
            </Link>
        </div>
    )

    const columns = getCustomerColumns(
        handleViewCustomer,
        handleDeleteCustomer
    )
    if (isLoading && !isLoaded) {
        return <Loader />;
    }
    return (
        <>
            <ReactTable
                title="Customer List"
                data={customerData}
                columns={columns}
                itemPerPage={10}
                tableAction={tableAction}
            />

            {/* VIEW CANVAS */}
            <ManageCustomerCanvas
                show={showCanvas}
                onHide={() => setShowCanvas(false)}
                formData={selectedCustomer}
                setFormData={setSelectedCustomer}
                onSuccess={refreshCustomers}
            />

            {/* DELETE MODAL */}
            <DeleteConfirmModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                deleteFn={DeleteCustomerAPI}
                itemId={deleteCustomer?.id}
                itemName={deleteCustomer?.name}
                onSuccess={refreshCustomers}
            />
        </>
    )
}

export default ManageCustomerList