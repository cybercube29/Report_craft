"use client";

import { Card, Button, Col } from "react-bootstrap";

const ReportCard = ({
    project,
    version,
    index,
    router,
    userId,
    handleOpenDetails,
    handleCloneReport,
    getBtnStyle,
    formatDateTime,
    isAlreadyCloned
}) => {

    const isCreator = userId === project.creatorId;

    // ✅ safest cloned check
    const isCloned = isAlreadyCloned?.(version);

    // ✅ backend se direct use kar
    const isLatestVersion = version.isLatest;

    // 🔥 FINAL CLONE LOGIC (CLEAN + CORRECT)
    const canShowClone =
        isCreator &&
        isLatestVersion &&
        version?.status?.toUpperCase() === "PUBLISHED" &&
        !isCloned;

    const canDownload = !!version.pdfFileKey;

    const canEdit =
        (version.status === "DRAFT" && userId === project.creatorId) ||
        (version.status === "UNDER_REVIEW" && userId === project.reviewerId) ||
        (version.status === "REVIEWED" && userId === project.approverId) ||
        (version.status === "APPROVED" && userId === project.publisherId);

    console.log("====== DEBUG CLONE ======");
    console.log("userId:", userId);
    console.log("creatorId:", project.creatorId);
    console.log("isCreator:", isCreator);
    console.log("isLatest:", version.isLatest);
    console.log("status:", version.status);
    console.log("isCloned:", isCloned);
    console.log("=========================");

    return (
        <Col md={6} lg={4} className="mb-4">
            <Card className="shadow-sm h-100 border-0">

                {/* HEADER */}
                <Card.Header className="d-flex justify-content-between align-items-center bg-light border-0">

                    <div>
                        <h6 className="mb-0 fw-semibold text-primary">
                            {project.projectName}
                        </h6>

                        <div className="d-flex align-items-center gap-2 mt-1">
                            <small className="text-muted">
                                Version: v{version.versionNumber || index + 1}
                            </small>
                        </div>

                        <span
                            className={`badge fs-12 px-2 py-1 mt-1
                            ${version.status === "DRAFT"
                                    ? "bg-secondary"
                                    : version.status === "UNDER_REVIEW"
                                        ? "bg-warning text-dark"
                                        : version.status === "REVIEWED"
                                            ? "bg-info text-dark"
                                            : version.status === "APPROVED"
                                                ? "bg-success"
                                                : "bg-dark"
                                }`}
                        >
                            {version.status || "unknown"}
                        </span>
                    </div>

                    <div className="d-flex align-items-center gap-1">

                        <Button
                            size="sm"
                            variant="primary"
                            onClick={() =>
                                router.push(
                                    `/my-projects/view/${project.id}/web-application?versionId=${version.id}`
                                )
                            }
                        >
                            View
                        </Button>

                        <Button
                            size="sm"
                            variant="outline-info"
                            onClick={() => handleOpenDetails(version)}
                        >
                            Details
                        </Button>

                    </div>

                </Card.Header>

                {/* BODY */}
                <Card.Body className="d-flex flex-column justify-content-between">

                    <div className="mb-2 fw-medium">
                        {version.title || "Report"}
                    </div>

                    <div className="mb-2">
                        <div className="row text-muted">
                            <div className="col-6">
                                Created: {formatDateTime(version.createdAt)}
                            </div>
                            <div className="col-6 text-end">
                                Updated: {formatDateTime(version.updatedAt)}
                            </div>
                        </div>
                    </div>

                    {/* 🔥 CLONED BADGE */}
                    {isCloned && (
                        <span className="badge bg-warning text-dark mb-2">
                            Cloned
                        </span>
                    )}

                    {/* ACTIONS */}
                    <div className="d-flex justify-content-end gap-2">

                        {/* EDIT */}
                        <Button
                            size="sm"
                            variant="outline-secondary"
                            disabled={!canEdit}
                            style={getBtnStyle(canEdit)}
                            onClick={() =>
                                canEdit &&
                                router.push(
                                    `/my-projects/view/${project.id}/web-application?versionId=${version.id}`
                                )
                            }
                        >
                            <i className="ri-edit-line"></i>
                        </Button>

                        {/* DOWNLOAD */}
                        <Button
                            size="sm"
                            variant="outline-success"
                            disabled={!canDownload}
                            style={getBtnStyle(canDownload)}
                            onClick={() =>
                                canDownload &&
                                window.open(version.pdfFileKey, "_blank")
                            }
                        >
                            <i className="ri-download-line"></i>
                        </Button>

                        {/* 🔥 CLONE BUTTON */}
                        {canShowClone && (
                            <Button
                                size="sm"
                                variant="outline-warning"
                                onClick={() => handleCloneReport(version)}
                            >
                                <i className="ri-file-copy-line"></i>
                            </Button>
                        )}

                    </div>

                </Card.Body>

            </Card>
        </Col>
    );
};

export default ReportCard;