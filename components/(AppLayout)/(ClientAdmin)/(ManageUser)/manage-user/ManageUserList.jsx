"use client";

import React, { useEffect, useState } from "react";
import ReactTable from "@/components/shared/react-table/ReactTable";
import { Button } from "react-bootstrap";
import Link from "next/link";
import Swal from "sweetalert2";

import { getUserColumns } from "./ManageUserColumnHelper";
import UserViewCanvas from "./UserViewCanvas";

import { useDispatch, useSelector } from "react-redux";
import { getUsersByClient } from "@/shared/redux/clientUserList/thunk";

import Loader from "@/shared/layouts-components/loader/loader";
import { useUserInfo } from "@/shared/hooks/userInfo/useUserInfo";

import DeleteConfirmModal from "@/components/shared/common/DeleteConfirmModal";
import { DeleteUserAPI } from "@/service/api";

const ManageUserList = () => {

    const dispatch = useDispatch();

    const { clientId, isLoading: userLoading } = useUserInfo(); // 🔥 DYNAMIC

    const { data = [], isLoading, isLoaded } = useSelector(
        (state) => state.ClientUserList
    );

    useEffect(() => {
        if (!clientId || isLoaded) return; // ✅ already loaded → API skip

        dispatch(getUsersByClient(clientId));
    }, [clientId, dispatch, isLoaded]);

    useEffect(() => {
        const handleFocus = () => {
            if (clientId) {
                dispatch(getUsersByClient(clientId));
            }
        };

        window.addEventListener("focus", handleFocus);

        return () => window.removeEventListener("focus", handleFocus);
    }, [clientId, dispatch]);

    const [showCanvas, setShowCanvas] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteUser, setDeleteUser] = useState(null);

    const handleViewUser = (user) => {
        setSelectedUser(user);
        setShowCanvas(true);
    };

    const handleDeleteUser = (user) => {
        console.log("🔥 DELETE CLICK:", user);

        setDeleteUser(user);
        setShowDeleteModal(true);
    };
    const refreshUsers = () => {
        if (clientId) {
            dispatch(getUsersByClient(clientId));
        }
    };

    const columns = getUserColumns(handleViewUser, handleDeleteUser);

    const tableAction = (
        <div className="d-flex justify-content-end">
            <Link href="/manage-user/create">
                <Button variant="primary" size="sm">
                    <i className="ri-add-line me-1"></i>
                    Add User
                </Button>
            </Link>
        </div>
    );

    // ✅ ONLY first time loader
    if ((isLoading || userLoading) && !isLoaded) {
        return <Loader />;
    }

    return (
        <>
            <ReactTable
                title="User List"
                data={data}
                columns={columns}
                itemPerPage={10}
                tableAction={tableAction}
            />

            <UserViewCanvas
                show={showCanvas}
                onClose={() => setShowCanvas(false)}
                user={selectedUser}
                onRefresh={() => dispatch(getUsersByClient(clientId))}
            />

            <DeleteConfirmModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                deleteFn={DeleteUserAPI} // 🔥 API yaha pass
                itemId={deleteUser?.userId || deleteUser?.id} // 🔥 SAFE ID
                itemName={deleteUser?.firstName}
                onSuccess={refreshUsers} // 🔥 AUTO REFRESH
            />
        </>
    );
};

export default ManageUserList;