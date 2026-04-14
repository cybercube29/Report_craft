"use client";

import { PermissionEngine } from "@/access-control/permissionEngine";
import DeleteConfirmModal from "@/components/shared/common/DeleteConfirmModal";
import ReactTable from "@/components/shared/react-table/ReactTable";
import Loader from "@/shared/layouts-components/loader/loader";

import {
    CreateReportVersionAPI,
    DeleteProjectAPI,
    updateReportVersionAPI,
} from "@/service/api";

import { getAllProjects } from "@/shared/redux/allProject/thunk";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { getMyClientColumns } from "./MyClientColumns";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { safeApiCall } from "@/utils/apiHandler";

const MyClientList = () => {

    const [selectedProject, setSelectedProject] = useState(null);

    const [loading, setLoading] = useState(false); // 🔥 action loader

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

    const filteredProjects = projectData || [];

    // ================= HANDLERS =================

    const handleViewProject = (project) => {
        setSelectedProject(project);
        setShowCanvas(true);
    };


    const columns = getMyClientColumns({
        handleViewProject,
    });

    const tableAction = (
        <div className="d-flex justify-content-end">
            <Link href={"/my-projects/create"}>
                <Button variant="primary" size="sm">
                    <i className="ri-add-line me-1"></i> Add Project
                </Button>
            </Link>
        </div>
    );

    // ================= 🔥 LOADING LOGIC =================

    // ✅ FIRST LOAD → loader
    if (!isLoaded || isLoading) {
        return <Loader />;
    }

    // ================= UI =================

    return (
        <>
            {/* 🔥 ACTION LOADER OVERLAY */}
            {loading && <Loader />}

            <ReactTable
                title={PermissionEngine.getDashboardTitle()}
                data={filteredProjects}
                columns={columns}
                tableAction={
                    PermissionEngine.canCreateProject()
                        ? tableAction
                        : null
                }
            />


        </>
    );
};

export default MyClientList;