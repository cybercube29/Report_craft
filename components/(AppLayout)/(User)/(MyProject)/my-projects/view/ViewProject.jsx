"use client";

import { Card, Button, Row, Col } from "react-bootstrap";
import { useRouter } from "next/navigation";
import {
    CreateReportVersionAPI,
    GetReportVersionById,
    SaveReportDataAPI
} from "@/service/api";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useUserInfo } from "@/shared/hooks/userInfo/useUserInfo";
import ReportDetailsCanvas from "./ReportDetailsCanvas";
import { useState } from "react";
import ReportCard from "./ReportCard";
import Loader from "@/shared/layouts-components/loader/loader";

const ViewProject = () => {
    const router = useRouter();
    const [showDetails, setShowDetails] = useState(false);
    const [selectedVersion, setSelectedVersion] = useState(null);

    const [showCloneModal, setShowCloneModal] = useState(false);

    const { data, isLoading } = useSelector(
        (state) => state.ReportProject
    );

    const { userId } = useUserInfo();

    const project = data || {};

    if (isLoading) {
        return <Loader />;
    }

    const hasVersion =
        Array.isArray(project?.versions) &&
        project.versions.length > 0;

    const latestVersion = project?.versions?.find(v => v.isLatest);

    const getBtnStyle = (enabled) => ({
        opacity: enabled ? 1 : 0.4,
        cursor: enabled ? "pointer" : "not-allowed",
        filter: enabled ? "none" : "grayscale(100%)"
    });

    // ================= CREATE =================


    const handleCreateReport = async () => {
        try {
            if (latestVersion?.id) {
                router.push(
                    `/my-projects/view/${project.id}/web-application?versionId=${latestVersion.id}`
                );
                return;
            }

            const payload = {
                reportProjectId: project.id,
                finalReport: false,
                title: project.projectName || "Initial Draft",
                changeSummary: "Created manually",
                isLatest: true,
                isPublished: false
            };

            const res = await CreateReportVersionAPI(payload);
            const version = res?.data?.data || res?.data;

            toast.success("Report created 🚀");

            router.push(
                `/my-projects/view/${project.id}/web-application?versionId=${version.id}`
            );

        } catch (err) {
            console.error(err);
            toast.error("Failed ❌");
        }
    };

    // ================= 🔥 RETRY HELPER =================
    const saveDataWithRetry = async (versionId, data, retries = 3) => {
        try {
            return await SaveReportDataAPI(versionId, {
                reportData: data
            });
        } catch (err) {
            if (err?.response?.status === 429 && retries > 0) {
                console.warn("⏳ Retry due to 429...");
                await new Promise(res => setTimeout(res, 1000));
                return saveDataWithRetry(versionId, data, retries - 1);
            }
            throw err;
        }
    };

    // ================= 🔥 FIXED CLONE ================
    const isAlreadyCloned = (version) => {
        return project?.versions?.some((v) =>
            v?.changeSummary &&
            v.changeSummary.includes(`v${version.versionNumber}`)
        );
    };


    const handleCloneReport = async (version) => {
        try {
            if (version?.status?.toUpperCase() !== "PUBLISHED") {
                toast.error("Only PUBLISHED version can be cloned ❌");
                return;
            }

            const alreadyCloned = project?.versions?.some((v) =>
                v?.changeSummary?.includes(`v${version.versionNumber}`)
            );

            if (alreadyCloned) {
                toast.error(
                    `Clone already exists for v${version.versionNumber} ❌`
                );
                return;
            }

            // 🔥 POPUP CONFIRMATION
            const isFullClone = window.confirm(
                "Do you want to clone full report data?\n\nOK = Full Clone\nCancel = Empty Clone"
            );

            const payload = {
                reportProjectId: project.id,
                finalReport: false,
                title: version.title || "Cloned Report",
                changeSummary: `Cloned from v${version.versionNumber}`,
                isLatest: true,
                isPublished: false,

                // 🔥 DYNAMIC VALUE
                cloneLastReport: isFullClone
            };

            console.log("🔥 CLONE PAYLOAD:", payload);

            const res = await CreateReportVersionAPI(payload);
            const newVersion = res?.data?.data || res?.data;

            toast.success(
                `Cloned v${version.versionNumber} ${isFullClone ? "(Full Data)" : "(Empty)"
                } 🚀`
            );

            router.refresh();
            router.push(
                `/my-projects/view/${project.id}/web-application?versionId=${newVersion.id}`
            );

        } catch (err) {
            const backendMessage =
                err?.response?.data?.message ||
                err?.message ||
                "Clone failed ❌";

            toast.error(backendMessage);
        }
    };

    const handleOpenDetails = (version) => {
        setSelectedVersion(version);
        setShowDetails(true);
    };

    const handleCloseDetails = () => {
        setShowDetails(false);
        setSelectedVersion(null);
    };


    const formatDateTime = (date) => {
        if (!date) return "-";

        const d = new Date(date);

        return d.toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const sortedVersions = [...(project.versions || [])].sort(
        (a, b) => b.versionNumber - a.versionNumber
    );

    return (
        <>
            <Row className="mt-4">

                {!hasVersion && (
                    <Col md={6} lg={4} className="mb-4">
                        <Card className="shadow-sm h-100 border-0">

                            <Card.Header className="d-flex justify-content-between align-items-center bg-light border-0">
                                <div>
                                    <h6 className="mb-0 fw-semibold text-primary">
                                        {project.projectName}
                                    </h6>
                                    <small className="text-muted">
                                        No Version Yet
                                    </small>
                                </div>

                                <Button
                                    size="sm"
                                    variant="success"
                                    onClick={handleCreateReport}
                                >
                                    Add New
                                </Button>
                            </Card.Header>

                            <Card.Body>
                                <div className="text-muted">
                                    No report created yet
                                </div>
                            </Card.Body>

                        </Card>
                    </Col>
                )}

                {hasVersion && sortedVersions.map((version, index) => (
                    <ReportCard
                        key={version.id}
                        project={project}
                        version={version}
                        index={index}
                        router={router}
                        userId={userId}
                        handleOpenDetails={handleOpenDetails}
                        handleCloneReport={handleCloneReport}
                        getBtnStyle={getBtnStyle}
                        formatDateTime={formatDateTime}
                        isAlreadyCloned={isAlreadyCloned}
                    />
                ))}

            </Row>

            <ReportDetailsCanvas
                show={showDetails}
                onClose={handleCloseDetails}
                project={project}
                version={selectedVersion}
            />
        </>


    );
};

export default ViewProject;