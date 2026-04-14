"use client";

import React, { useState, useEffect } from "react";
import ReactTable from "@/components/shared/react-table/ReactTable";
import { Button } from "react-bootstrap";
import Swal from "sweetalert2";
import { getDepartmentColumns } from "./ManageDepartmentColumnHelper";
import DepartmentCanvas from "./DepartmentCanvas";
import { useDispatch, useSelector } from "react-redux";

// ✅ thunk only for GET
import {
    getAllClientDepartments,
} from "@/shared/redux/clientDepartment/thunk";

// ✅ DIRECT API IMPORT
import { DeleteDepartmentAPI } from "@/service/api";

const ManageDepartmentList = () => {
    const dispatch = useDispatch();

    const { data = [], isLoading, isLoaded } = useSelector(
        (state) => state.ClientDepartment
    );

    // ✅ INITIAL LOAD
    useEffect(() => {
        if (!isLoaded && !isLoading) {
            dispatch(getAllClientDepartments());
        }
    }, [dispatch, isLoaded, isLoading]);

    const [canvasType, setCanvasType] = useState(null);
    const [showCanvas, setShowCanvas] = useState(false);

    const [formData, setFormData] = useState({
        departmentName: "",
    });

    /* ================= ADD ================= */

    const handleAddClick = () => {
        setFormData({ departmentName: "" });
        setCanvasType("add");
        setShowCanvas(true);
    };

    /* ================= EDIT ================= */

    const handleEditDepartment = (dept) => {
        setFormData({
            departmentName: dept.departmentName,
            id: dept.id,
        });

        setCanvasType("edit");
        setShowCanvas(true);
    };

    /* ================= DELETE (DIRECT API) ================= */

    const handleDeleteDepartment = async (dept) => {
        console.log("🔥 DELETE CLICKED:", dept);

        const id = dept.id;

        if (!id) {
            Swal.fire("Error", "Invalid Department ID", "error");
            return;
        }

        const result = await Swal.fire({
            title: `Delete "${dept?.departmentName}" ?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, Delete",
        });

        if (result.isConfirmed) {
            try {
                console.log("🚀 CALLING DELETE API WITH ID:", id);

                const res = await DeleteDepartmentAPI(id);

                console.log("🔥 DELETE RESPONSE:", res);

                // ✅ success handle
                Swal.fire("Deleted!", "Department removed", "success");

                // ✅ refresh list
                dispatch(getAllClientDepartments());

            } catch (err) {
                console.error("❌ DELETE ERROR:", err);

                Swal.fire(
                    "Error",
                    err?.response?.data?.message || "Delete failed",
                    "error"
                );
            }
        }
    };

    const columns = getDepartmentColumns(
        handleEditDepartment,
        handleDeleteDepartment
    );

    // ✅ LOADING / EMPTY STATE
    if (isLoading) return <p className="text-center mt-4">Loading...</p>;



    return (
        <>
            <ReactTable
                title="Department List"
                data={data || []}
                columns={columns}
                itemPerPage={10}
                tableAction={
                    <div className="d-flex justify-content-end">
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={handleAddClick}
                        >
                            <i className="ri-add-line me-1"></i>
                            Add Department
                        </Button>
                    </div>
                }
            />


            <DepartmentCanvas
                type={canvasType}
                show={showCanvas}
                onHide={() => setShowCanvas(false)}
                formData={formData}
                setFormData={setFormData}
                refreshList={() => dispatch(getAllClientDepartments())}
            />
        </>
    );
};

export default ManageDepartmentList;