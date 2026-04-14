// "use client";

// import React from "react";
// import { Button } from "react-bootstrap";
// import { PermissionEngine } from "@/access-control/permissionEngine";

// const FullReportLayout = ({
//     activeSection,
//     reportStatus,

//     handleSaveDraft,
//     handleSubmit,
//     handleReviewed,
//     handleApprove,
//     handlePublish,
//     handleArchive,

//     setShowRejectModal,
//     onAddObservationClick,

//     children,
//     canEdit,
// }) => {
//     return (
//         <div className="w-100 h-100 bg-white d-flex flex-column">

//             {/* 🔥 TOP BAR */}
//             <div className="border-bottom px-4 py-3 d-flex justify-content-between align-items-center flex-wrap">

//                 <div>
//                     {(activeSection === "observation" || activeSection === "poc") && (
//                         <Button
//                             onClick={onAddObservationClick}
//                             disabled={!canEdit}
//                         >
//                             + Add Observation
//                         </Button>
//                     )}
//                 </div>

//                 <div className="d-flex gap-2 flex-wrap">

//                     {(reportStatus === "DRAFT" || reportStatus === "REJECTED") && (
//                         <>
//                             <Button variant="secondary" onClick={handleSaveDraft}>
//                                 Save as Draft
//                             </Button>
//                             <Button variant="primary" onClick={handleSubmit}>
//                                 {reportStatus === "REJECTED"
//                                     ? "Re-submit for Review"
//                                     : "Submit for Review"}
//                             </Button>
//                         </>
//                     )}

//                     {reportStatus === "UNDER_REVIEW" && (
//                         <>
//                             <Button variant="warning" onClick={handleReviewed}>
//                                 Mark as Reviewed
//                             </Button>
//                             <Button variant="danger" onClick={() => setShowRejectModal(true)}>
//                                 Reject
//                             </Button>
//                         </>
//                     )}

//                     {reportStatus === "REVIEWED" && (
//                         <>
//                             <Button variant="success" onClick={handleApprove}>
//                                 Approve
//                             </Button>
//                             <Button variant="danger" onClick={() => setShowRejectModal(true)}>
//                                 Reject
//                             </Button>
//                         </>
//                     )}

//                     {reportStatus === "APPROVED" && (
//                         <>
//                             <Button variant="dark" onClick={handlePublish}>
//                                 Publish Report
//                             </Button>
//                             <Button variant="danger" onClick={() => setShowRejectModal(true)}>
//                                 Reject
//                             </Button>
//                         </>
//                     )}

//                     {reportStatus === "PUBLISHED" && (
//                         <Button variant="secondary" onClick={handleArchive}>
//                             Archive
//                         </Button>
//                     )}
//                 </div>
//             </div>

//             {/* 🔥 CONTENT */}
//             <div className="flex-grow-1 px-4 py-4" style={{ overflowY: "auto" }}>
//                 {children}
//             </div>
//         </div>
//     );
// };

// export default FullReportLayout;


"use client";

import React from "react";
import { Button } from "react-bootstrap";

const FullReportLayout = ({
    activeSection,
    reportStatus,
    handleSaveDraft,
    handleSubmit,
    handleReviewed,
    handleApprove,
    handlePublish,
    handleArchive,
    setShowRejectModal,
    onAddObservationClick,
    children,
    canEdit,
    permissions = {},
}) => {
    console.log("📌 FullReportLayout render:", {
        activeSection,
        reportStatus,
        canEdit,
        permissions,
    });

    return (
        <div className="w-100 h-100 bg-white d-flex flex-column">
            <div className="border-bottom px-4 py-3 d-flex justify-content-between align-items-center flex-wrap">
                <div>
                    {(activeSection === "observation" || activeSection === "poc") && (
                        <Button onClick={onAddObservationClick} disabled={!canEdit}>
                            + Add Observation
                        </Button>
                    )}
                </div>

                <div className="d-flex gap-2 flex-wrap">
                    {permissions.canSaveDraft && (
                        <Button variant="secondary" onClick={handleSaveDraft}>
                            Save as Draft
                        </Button>
                    )}

                    {permissions.canSubmit && (
                        <Button variant="primary" onClick={handleSubmit}>
                            {reportStatus === "REJECTED" ? "Re-submit for Review" : "Submit for Review"}
                        </Button>
                    )}

                    {permissions.canReview && (
                        <>
                            <Button variant="warning" onClick={handleReviewed}>
                                Mark as Reviewed
                            </Button>
                            {permissions.canReject && (
                                <Button variant="danger" onClick={() => setShowRejectModal(true)}>
                                    Reject
                                </Button>
                            )}
                        </>
                    )}

                    {permissions.canApprove && (
                        <>
                            <Button variant="success" onClick={handleApprove}>
                                Approve
                            </Button>
                            {permissions.canReject && (
                                <Button variant="danger" onClick={() => setShowRejectModal(true)}>
                                    Reject
                                </Button>
                            )}
                        </>
                    )}

                    {permissions.canPublish && (
                        <>
                            <Button variant="dark" onClick={handlePublish}>
                                Publish Report
                            </Button>
                            {permissions.canReject && (
                                <Button variant="danger" onClick={() => setShowRejectModal(true)}>
                                    Reject
                                </Button>
                            )}
                        </>
                    )}

                    {permissions.canArchive && (
                        <Button variant="secondary" onClick={handleArchive}>
                            Archive
                        </Button>
                    )}
                </div>
            </div>

            <div className="flex-grow-1 px-4 py-4" style={{ overflowY: "auto" }}>
                {children}
            </div>
        </div>
    );
};

export default FullReportLayout;