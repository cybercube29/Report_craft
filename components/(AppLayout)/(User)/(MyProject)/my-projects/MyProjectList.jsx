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
import { getMyProjectColumns } from "./MyProjectColumns";
import MyProjectViewCanvas from "./MyProjectViewCanvas";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { safeApiCall } from "@/utils/apiHandler";

const MyProjectList = () => {
    const router = useRouter();

    const [showCanvas, setShowCanvas] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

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

    console.log("📊 MyProjectList - Projects loaded:", filteredProjects);

    const handleEditClick = (project) => {
        setSelectedProject(project);
        setShowCanvas(true);
    };

    const handleDeleteProject = (project) => {
        if (project.status !== "DRAFT") {
            toast.error("Only Draft project can be deleted ❌");
            return;
        }

        if (project.versions?.length > 0) {
            toast.error("Project cannot be deleted (has reports) ❌");
            return;
        }

        setSelectedProject(project);
        setShowDeleteModal(true);
    };

    const handleDeleteAPI = async (id) => {
        setLoading(true);
        try {
            await safeApiCall(
                () => DeleteProjectAPI(id),
                {
                    successMessage: "Project deleted successfully ✅",
                    onSuccess: () => dispatch(getAllProjects()),
                }
            );
        } finally {
            setLoading(false);
        }
    };

    const handleCreateReport = async (project) => {
        setLoading(true);
        try {
            const payload = {
                reportProjectId: project.id,
                finalReport: false,
                title: project.projectName || "Initial Draft",
                changeSummary: "Created manually",
                isLatest: true,
                isPublished: false
            };

            const extractVersion = (res) => res?.data?.data || res?.data;

            let versionId = project?.versions?.find((v) => v.isLatest)?.id;
            let version;

            if (versionId) {
                const res = await updateReportVersionAPI(versionId, payload);
                version = extractVersion(res);
                versionId = version?.id || versionId;
                toast.success("Version updated ✅");
            } else {
                const res = await CreateReportVersionAPI(payload);
                version = extractVersion(res);

                if (!version?.id) {
                    throw new Error("Invalid version response");
                }

                versionId = version.id;
                toast.success("Version created 🚀");
            }

            router.push(
                `/my-projects/edit/${project.id}/web-application?versionId=${versionId}`
            );

        } catch (err) {
            console.error(err);
            toast.error("Operation failed ❌");
        } finally {
            setLoading(false);
        }
    };

    const handleViewProject = (project) => {
        if (!project?.id) {
            toast.error("Project not found ❌");
            return;
        }

        router.push(`/my-projects/view/${project.id}/`);
    };

    const columns = getMyProjectColumns({
        handleViewProject,
        handleEditClick,
        handleDeleteProject,
        handleCreateReport,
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
                title="All Projects"
                data={filteredProjects}
                columns={columns}
                tableAction={tableAction}
            />

            <MyProjectViewCanvas
                show={showCanvas}
                onClose={() => setShowCanvas(false)}
                project={selectedProject}
            />

            <DeleteConfirmModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                deleteFn={handleDeleteAPI}
                itemId={selectedProject?.id}
                itemName={selectedProject?.customerName}
            />
        </>
    );
};

export default MyProjectList;