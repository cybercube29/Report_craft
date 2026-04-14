"use client";

import React, { useEffect } from "react";
import ReactTable from "@/components/shared/react-table/ReactTable";
import { getUserColumns } from "./UserColumnHelper";
import { PermissionEngine } from "@/access-control/permissionEngine";
import { useDispatch, useSelector } from "react-redux";
import { getAllProjects } from "@/shared/redux/allProject/thunk";

const UserList = () => {

    const dispatch = useDispatch();

    // 🔥 REDUX DATA
    const {
        data: projectData = [],
        isLoading,
        isLoaded,
    } = useSelector((state) => state.AllProjects || {});

    // 🔥 API CALL
    useEffect(() => {
        if (!isLoaded && !isLoading) {
            dispatch(getAllProjects());
        }
    }, [dispatch, isLoaded, isLoading]);

    const columns = getUserColumns();

    return (
        <ReactTable
            title="All Projects"
            data={projectData}
            columns={columns}
            itemPerPage={10}
        />
    );
};

export default UserList;