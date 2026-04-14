// "use client";

// import { useEffect, useMemo, useCallback, useState } from "react";
// import { Button, Card, Modal, Row, Form, Col, Badge, Nav, Tab } from "react-bootstrap";
// import SidebarNavigation from "./SidebarNavigation";
// import ObservationSection from "./dynamic-page/ObservationSection";
// import ProofOfConceptSection from "./dynamic-page/ProofOfConceptSection";
// import CoverPageSection from "./dynamic-page/CoverPageSection";
// import DocumentControlSection from "./dynamic-page/DocumentControlSection";
// import EngagementScopeSection from "./dynamic-page/EngagementScopeSection";
// import AuditTeamSection from "./dynamic-page/AuditTeamSection";
// import AuditTimelineSection from "./dynamic-page/AuditTimelineSection";
// import ToolsUsedSection from "./dynamic-page/ToolsUsedSection";
// import TestCasesSection from "./dynamic-page/TestCasesSection";
// import ExecutiveSummarySection from "./dynamic-page/ExecutiveSummarySection";

// import ReportPageWrapper from "@/components/shared/page-wrapper-report/ReportPageWrapper";
// import { PermissionEngine } from "@/access-control/permissionEngine";
// import IntroductionSection from "./static-page/IntroductionSection";
// import AuditMethodologySection from "./static-page/AuditMethodologySection";
// import DetailedTechnicalFindingsSection from "./static-page/DetailedTechnicalFindingsSection";
// ;
// import ObservationPOCTableView from "./nav-bar/ObservationPOCTableView";
// import FullReportLayout from "./nav-bar/FullReportLayout";
// import ReportStepper from "./dynamic-page/ReportStepper";
// // ✅ Common Footer Component
// const PageNavFooter = ({
//     onPrev,
//     onNext,
//     disablePrev = false,
//     disableNext = false,
//     prevLabel = "Previous Page",
//     nextLabel = "Save & Next Page",
// }) => {
//     return (
//         <div className="d-flex justify-content-between mt-4">
//             <Button variant="secondary" onClick={onPrev} disabled={disablePrev}>
//                 {prevLabel}
//             </Button>

//             <Button variant="primary" onClick={onNext} disabled={disableNext}>
//                 {nextLabel}
//             </Button>
//         </div>
//     );
// };

// const WebApplicationTemplateView = (props) => {
//     const {
//         projectData,
//         activeSection,
//         setActiveSection,

//         observations = [],
//         setObservations,

//         currentIndex,
//         setCurrentIndex,
//         currentObservation,

//         coverData,
//         setCoverData,
//         documentData,
//         setDocumentData,

//         engagementScope,
//         setEngagementScope,
//         auditTeam,
//         setAuditTeam,
//         auditTimeline,
//         setAuditTimeline,

//         toolsUsed,
//         setToolsUsed,

//         executiveSummary,
//         setExecutiveSummary,

//         testCases,
//         setTestCases,

//         allowedActions = [],

//         handleSaveDraft,
//         handleSubmit,
//         handlePublish,

//         handleReviewed,
//         handleApprove,
//         handleReject,
//         handleArchive,

//         proofOfConcept = [],
//         setProofOfConcept,

//         handleAddObservation,
//         handleObservationChange,
//         handleDeleteObservation,
//         handleDeletePOC,
//         handlePOCChange,

//         reportStatus,
//         permissions = {},

//         saveReportToBackend,
//     } = props;

//     // 🔥 MASTER CONTROL
//     const isEditable = permissions.isDraft;

//     // optional granular
//     const isReviewMode = permissions.isReview;
//     const isApprovedMode = permissions.isApproved;


//     const steps = ["DRAFT", "UNDER_REVIEW", "APPROVED", "PUBLISHED"];
//     const currentStepIndex = steps.indexOf(reportStatus);

//     const [showRejectModal, setShowRejectModal] = useState(false);
//     const [rejectRemark, setRejectRemark] = useState("");
//     const [activeTab, setActiveTab] = useState("report");

//     const safeCurrentObservation = useMemo(() => {
//         return currentObservation ?? observations?.[currentIndex] ?? null;
//     }, [currentObservation, observations, currentIndex]);

//     const clampIndex = useCallback((idx, len) => {
//         if (len <= 0) return 0;
//         return Math.max(0, Math.min(idx, len - 1));
//     }, []);

//     const makeEmptyPOC = useCallback((index, obsId) => {
//         return {
//             number: index + 1,
//             obsId: obsId ?? null,
//             title: "",
//             description: "",
//             url: "",
//             imageUrl: "",
//             imageName: "",
//         };
//     }, []);

//     useEffect(() => {
//         if (!Array.isArray(observations) || !Array.isArray(proofOfConcept)) return;

//         const existingByObsId = new Map(
//             proofOfConcept.filter((p) => p && p.obsId != null).map((p) => [p.obsId, p])
//         );

//         const normalized = observations.map((obs, idx) => {
//             const existing = existingByObsId.get(obs?.id) || proofOfConcept[idx] || makeEmptyPOC(idx, obs?.id);

//             return {
//                 ...makeEmptyPOC(idx, obs?.id),
//                 ...existing,
//                 number: idx + 1,
//                 obsId: obs?.id ?? null,
//             };
//         });

//         const same =
//             normalized.length === proofOfConcept.length &&
//             normalized.every((n, i) => {
//                 const p = proofOfConcept[i];
//                 return (
//                     p &&
//                     n.number === p.number &&
//                     n.obsId === p.obsId &&
//                     n.title === p.title &&
//                     n.description === p.description &&
//                     n.url === p.url &&
//                     n.imageUrl === p.imageUrl &&
//                     n.imageName === p.imageName
//                 );
//             });

//         if (!same) setProofOfConcept(normalized);

//         setCurrentIndex((prev) => clampIndex(prev, observations.length));
//     }, [observations, proofOfConcept, setProofOfConcept, setCurrentIndex, clampIndex, makeEmptyPOC]);

//     const currentPOC = useMemo(() => {
//         const obsId = safeCurrentObservation?.id ?? observations?.[currentIndex]?.id;
//         return proofOfConcept?.[currentIndex] || makeEmptyPOC(currentIndex, obsId);
//     }, [proofOfConcept, currentIndex, safeCurrentObservation, observations, makeEmptyPOC]);

//     const deleteAtIndex = useCallback(
//         (idx) => {
//             const nextLen = Math.max(0, observations.length - 1);

//             setObservations((prev) => (Array.isArray(prev) ? prev.filter((_, i) => i !== idx) : prev));
//             setProofOfConcept((prev) => (Array.isArray(prev) ? prev.filter((_, i) => i !== idx) : prev));

//             setCurrentIndex((prev) => clampIndex(prev, nextLen));
//         },
//         [observations.length, setObservations, setProofOfConcept, setCurrentIndex, clampIndex]
//     );

//     const onAddObservationClick = useCallback(() => {
//         if (typeof handleAddObservation === "function") {
//             handleAddObservation();
//             setActiveSection("observation");
//             setCurrentIndex(observations.length);
//             return;
//         }

//         const newId = Date.now();
//         setObservations((prev) => [
//             ...(Array.isArray(prev) ? prev : []),
//             { id: newId, title: "", severity: "", status: "", cwe: "", abstract: "", impact: "", recommendation: "" },
//         ]);

//         setActiveSection("observation");
//         setCurrentIndex(observations.length);
//     }, [handleAddObservation, observations.length, setActiveSection, setCurrentIndex, setObservations]);

//     const sectionFlow = useMemo(
//         () => [
//             "cover",
//             "document",
//             "introduction",
//             "engagement",
//             "auditTeam",
//             "auditTimeline",
//             "auditMethodology",
//             "tools",             // ✅ tools first
//             "executive",
//             "detailedFindings",  // ✅ detailed after executive
//             "observation",
//             "poc",
//             "testCases",         // ✅ testCases last (as sidebar)
//         ],
//         []
//     );

//     const activeIdx = useMemo(() => sectionFlow.indexOf(activeSection), [activeSection, sectionFlow]);

//     const goNextSection = useCallback(() => {
//         const idx = sectionFlow.indexOf(activeSection);
//         if (idx === -1) return;
//         const next = sectionFlow[Math.min(idx + 1, sectionFlow.length - 1)];
//         setActiveSection(next);
//     }, [activeSection, sectionFlow, setActiveSection]);

//     const goPrevSection = useCallback(() => {
//         const idx = sectionFlow.indexOf(activeSection);
//         if (idx === -1) return;
//         const prev = sectionFlow[Math.max(idx - 1, 0)];
//         setActiveSection(prev);
//     }, [activeSection, sectionFlow, setActiveSection]);


//     const handleSaveAndNext = async () => {
//         try {
//             // 🔥 STEP 1: SAVE API
//             await saveReportToBackend?.();

//             // 🔥 STEP 2: OBSERVATION ↔ POC FLOW
//             if (activeSection === "observation") {
//                 setActiveSection("poc");
//                 return;
//             }

//             if (activeSection === "poc") {
//                 const isLastObservation = currentIndex === observations.length - 1;

//                 if (!isLastObservation) {
//                     // 👉 next observation
//                     setCurrentIndex((prev) => prev + 1);
//                     setActiveSection("observation");
//                     return;
//                 }

//                 // 👉 LAST POC → next section
//                 goNextSection();
//                 return;
//             }

//             // 🔥 STEP 3: NORMAL SECTIONS
//             goNextSection();

//         } catch (err) {
//             console.error("❌ Save failed:", err);
//         }
//     };

//     // ✅ For normal sections only (not observation/poc)
//     const showGlobalFooter = true;

//     const isFirst = activeIdx <= 0;
//     const isLast = activeIdx === sectionFlow.length - 1;



//     if (!projectData) {
//         return <Loader />;
//     }
//     return (
//         <ReportPageWrapper
//             header={
//                 <>
//                     <div className="bg-white">

//                         {/* 🔥 TITLE */}
//                         <div className="py-2">

//                             {/* TITLE ONLY */}
//                             <div className="text-center">
//                                 <h4 className="fw-bold mb-0">
//                                     Web Application Security Report
//                                 </h4>
//                                 <div style={{ position: "absolute", right: 0, top: 0, width: 260 }}>
//                                     <ReportStepper status={reportStatus} />
//                                 </div>
//                             </div>

//                             {/* 🔥 DATE + STEPPER ROW */}
//                             <div className="position-relative mt-2 px-3">

//                                 {/* DATE CENTER */}
//                                 <div className="text-center text-muted small">
//                                     {new Date(projectData?.createdAt || Date.now()).toLocaleDateString("en-GB")}
//                                 </div>

//                                 {/* STEPPER RIGHT */}


//                             </div>

//                         </div>

//                         {/* 🔥 NAVBAR */}
//                         <div className="border-bottom">
//                             <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
//                                 <Nav className="nav nav-tabs tab-style-8">

//                                     <Nav.Item className="flex-fill">
//                                         <Nav.Link eventKey="report" className="text-center">
//                                             Full Report
//                                         </Nav.Link>
//                                     </Nav.Item>

//                                     <Nav.Item className="flex-fill">
//                                         <Nav.Link eventKey="observation" className="text-center">
//                                             Observations
//                                         </Nav.Link>
//                                     </Nav.Item>

//                                 </Nav>
//                             </Tab.Container>
//                         </div>


//                     </div>

//                 </>

//             }
//             sidebar={
//                 activeTab === "report" ? (
//                     <SidebarNavigation
//                         observations={observations}
//                         currentIndex={currentIndex}
//                         setCurrentIndex={setCurrentIndex}
//                         setSection={setActiveSection}
//                         activeSection={activeSection}
//                     />
//                 ) : undefined
//             }
//         >

//             {/* 🔥 OBSERVATION */}
//             {activeTab === "observation" && (

//                 <ObservationPOCTableView
//                     observations={observations}
//                     setObservations={setObservations}
//                     proofOfConcept={proofOfConcept}
//                     setProofOfConcept={setProofOfConcept}
//                     saveReportToBackend={saveReportToBackend}
//                     handleAddObservation={handleAddObservation}   // ✅ ADD THIS
//                 />
//             )}



//             {/* 🔥 FULL REPORT */}
//             {activeTab === "report" && (
//                 <FullReportLayout
//                     activeSection={activeSection}
//                     reportStatus={reportStatus}

//                     handleSaveDraft={handleSaveDraft}
//                     handleSubmit={handleSubmit}
//                     handleReviewed={handleReviewed}
//                     handleApprove={handleApprove}
//                     handlePublish={handlePublish}
//                     handleArchive={handleArchive}

//                     setShowRejectModal={setShowRejectModal}
//                     onAddObservationClick={onAddObservationClick}
//                 >

//                     {activeSection === "cover" && <CoverPageSection coverData={coverData} setCoverData={setCoverData} projectData={projectData} />}

//                     {activeSection === "document" && <DocumentControlSection documentData={documentData} setDocumentData={setDocumentData} />}

//                     {activeSection === "introduction" && <IntroductionSection />}

//                     {activeSection === "engagement" && <EngagementScopeSection engagementScope={engagementScope} setEngagementScope={setEngagementScope} />}

//                     {activeSection === "auditTeam" && <AuditTeamSection auditTeam={auditTeam} setAuditTeam={setAuditTeam} />}

//                     {activeSection === "auditTimeline" && <AuditTimelineSection auditTimeline={auditTimeline} setAuditTimeline={setAuditTimeline} />}

//                     {activeSection === "auditMethodology" && <AuditMethodologySection />}

//                     {activeSection === "detailedFindings" && <DetailedTechnicalFindingsSection />}

//                     {activeSection === "tools" && <ToolsUsedSection toolsUsed={toolsUsed} setToolsUsed={setToolsUsed} />}

//                     {activeSection === "executive" && <ExecutiveSummarySection executiveSummary={executiveSummary} setExecutiveSummary={setExecutiveSummary} />}

//                     {activeSection === "testCases" && <TestCasesSection testCases={testCases} setTestCases={setTestCases} />}

//                     {activeSection === "observation" && (
//                         safeCurrentObservation ? (
//                             <ObservationSection
//                                 number={currentIndex + 1}
//                                 observation={safeCurrentObservation}
//                                 onChange={handleObservationChange}
//                                 onDelete={() => handleDeleteObservation(safeCurrentObservation.id)}
//                             />
//                         ) : (
//                             <Card className="border-0 shadow-sm">
//                                 <Card.Body>
//                                     <p className="mb-0 text-muted">
//                                         No observation selected. Add an observation to start editing.
//                                     </p>
//                                 </Card.Body>
//                             </Card>
//                         )
//                     )}

//                     {activeSection === "poc" && (
//                         <ProofOfConceptSection
//                             number={currentIndex + 1}
//                             poc={currentPOC}
//                             onChange={handlePOCChange}
//                             onDelete={() => handleDeletePOC(currentPOC?.id)}
//                         />
//                     )}

//                     {showGlobalFooter && (
//                         <PageNavFooter
//                             onPrev={goPrevSection}
//                             onNext={handleSaveAndNext}
//                             disablePrev={isFirst}
//                             disableNext={false} // 🔥 IMPORTANT
//                         />
//                     )}

//                 </FullReportLayout>
//             )}

//         </ReportPageWrapper>
//     );
// };

// export default WebApplicationTemplateView;




"use client";

import { useEffect, useMemo, useCallback, useState } from "react";
import { Button, Card, Modal, Row, Form, Col, Badge, Nav, Tab } from "react-bootstrap";
import SidebarNavigation from "./SidebarNavigation";
import ObservationSection from "./dynamic-page/ObservationSection";
import ProofOfConceptSection from "./dynamic-page/ProofOfConceptSection";
import CoverPageSection from "./dynamic-page/CoverPageSection";
import DocumentControlSection from "./dynamic-page/DocumentControlSection";
import EngagementScopeSection from "./dynamic-page/EngagementScopeSection";
import AuditTeamSection from "./dynamic-page/AuditTeamSection";
import AuditTimelineSection from "./dynamic-page/AuditTimelineSection";
import ToolsUsedSection from "./dynamic-page/ToolsUsedSection";
import TestCasesSection from "./dynamic-page/TestCasesSection";
import ExecutiveSummarySection from "./dynamic-page/ExecutiveSummarySection";
import ReportPageWrapper from "@/components/shared/page-wrapper-report/ReportPageWrapper";
import IntroductionSection from "./static-page/IntroductionSection";
import AuditMethodologySection from "./static-page/AuditMethodologySection";
import DetailedTechnicalFindingsSection from "./static-page/DetailedTechnicalFindingsSection";
import ObservationPOCTableView from "./nav-bar/ObservationPOCTableView";
import FullReportLayout from "./nav-bar/FullReportLayout";
import ReportStepper from "./dynamic-page/ReportStepper";
import Loader from "@/shared/layouts-components/loader/loader";

const PageNavFooter = ({
    onPrev,
    onNext,
    disablePrev = false,
    disableNext = false,
    prevLabel = "Previous Page",
    nextLabel = "Save & Next Page",
}) => {
    return (
        <div className="d-flex justify-content-between mt-4">
            <Button variant="secondary" onClick={onPrev} disabled={disablePrev}>
                {prevLabel}
            </Button>

            <Button variant="primary" onClick={onNext} disabled={disableNext}>
                {nextLabel}
            </Button>
        </div>
    );
};

const WebApplicationTemplateView = (props) => {
    const {
        projectData,
        activeSection,
        setActiveSection,
        observations = [],
        setObservations,
        currentIndex,
        setCurrentIndex,
        currentObservation,
        coverData,
        setCoverData,
        documentData,
        setDocumentData,
        engagementScope,
        setEngagementScope,
        auditTeam,
        setAuditTeam,
        auditTimeline,
        setAuditTimeline,
        toolsUsed,
        setToolsUsed,
        executiveSummary,
        setExecutiveSummary,
        testCases,
        setTestCases,
        handleSaveDraft,
        handleSubmit,
        handlePublish,
        handleReviewed,
        handleApprove,
        handleReject,
        handleArchive,
        proofOfConcept = [],
        setProofOfConcept,
        handleAddObservation,
        handleObservationChange,
        handleDeleteObservation,
        handleDeletePOC,
        handlePOCChange,
        reportStatus,
        permissions = {},
        saveReportToBackend,
    } = props;

    const isEditable = permissions.canEdit;
    const isReadOnly = permissions.isReadOnly;
    const actingRole = permissions.actingRole;

    console.log("🖥️ WebApplicationTemplateView permissions:", permissions);

    const steps = ["DRAFT", "UNDER_REVIEW", "REVIEWED", "APPROVED", "PUBLISHED"];
    const currentStepIndex = steps.indexOf(reportStatus);

    const [showRejectModal, setShowRejectModal] = useState(false);
    const [rejectRemark, setRejectRemark] = useState("");
    const [activeTab, setActiveTab] = useState("report");

    const safeCurrentObservation = useMemo(() => {
        return currentObservation ?? observations?.[currentIndex] ?? null;
    }, [currentObservation, observations, currentIndex]);

    const clampIndex = useCallback((idx, len) => {
        if (len <= 0) return 0;
        return Math.max(0, Math.min(idx, len - 1));
    }, []);

    const makeEmptyPOC = useCallback((index, obsId) => {
        return {
            number: index + 1,
            obsId: obsId ?? null,
            title: "",
            description: "",
            url: "",
            imageUrl: "",
            imageName: "",
        };
    }, []);

    useEffect(() => {
        if (!Array.isArray(observations) || !Array.isArray(proofOfConcept)) return;

        const existingByObsId = new Map(
            proofOfConcept.filter((p) => p && p.obsId != null).map((p) => [p.obsId, p])
        );

        const normalized = observations.map((obs, idx) => {
            const existing = existingByObsId.get(obs?.id) || proofOfConcept[idx] || makeEmptyPOC(idx, obs?.id);

            return {
                ...makeEmptyPOC(idx, obs?.id),
                ...existing,
                number: idx + 1,
                obsId: obs?.id ?? null,
            };
        });

        const same =
            normalized.length === proofOfConcept.length &&
            normalized.every((n, i) => {
                const p = proofOfConcept[i];
                return (
                    p &&
                    n.number === p.number &&
                    n.obsId === p.obsId &&
                    n.title === p.title &&
                    n.description === p.description &&
                    n.url === p.url &&
                    n.imageUrl === p.imageUrl &&
                    n.imageName === p.imageName
                );
            });

        if (!same) {
            console.log("🔁 Syncing proofOfConcept with observations");
            setProofOfConcept(normalized);
        }

        setCurrentIndex((prev) => clampIndex(prev, observations.length));
    }, [observations, proofOfConcept, setProofOfConcept, setCurrentIndex, clampIndex, makeEmptyPOC]);

    const currentPOC = useMemo(() => {
        const obsId = safeCurrentObservation?.id ?? observations?.[currentIndex]?.id;
        return proofOfConcept?.[currentIndex] || makeEmptyPOC(currentIndex, obsId);
    }, [proofOfConcept, currentIndex, safeCurrentObservation, observations, makeEmptyPOC]);

    const onAddObservationClick = useCallback(() => {
        console.log("➕ onAddObservationClick from view", { isEditable, observationsLength: observations.length });

        if (!isEditable) {
            return;
        }

        if (typeof handleAddObservation === "function") {
            handleAddObservation();
            setActiveSection("observation");
            setCurrentIndex(observations.length);
            return;
        }

        const newId = Date.now();
        setObservations((prev) => [
            ...(Array.isArray(prev) ? prev : []),
            { id: newId, title: "", severity: "", status: "", cwe: "", abstract: "", impact: "", recommendation: "" },
        ]);

        setActiveSection("observation");
        setCurrentIndex(observations.length);
    }, [handleAddObservation, observations.length, setActiveSection, setCurrentIndex, setObservations, isEditable]);

    const sectionFlow = useMemo(
        () => [
            "cover",
            "document",
            "introduction",
            "engagement",
            "auditTeam",
            "auditTimeline",
            "auditMethodology",
            "tools",
            "executive",
            "detailedFindings",
            "observation",
            "poc",
            "testCases",
        ],
        []
    );

    const activeIdx = useMemo(() => sectionFlow.indexOf(activeSection), [activeSection, sectionFlow]);

    const goNextSection = useCallback(() => {
        const idx = sectionFlow.indexOf(activeSection);
        if (idx === -1) return;
        const next = sectionFlow[Math.min(idx + 1, sectionFlow.length - 1)];
        console.log("➡️ Moving to next section:", next);
        setActiveSection(next);
    }, [activeSection, sectionFlow, setActiveSection]);

    const goPrevSection = useCallback(() => {
        const idx = sectionFlow.indexOf(activeSection);
        if (idx === -1) return;
        const prev = sectionFlow[Math.max(idx - 1, 0)];
        console.log("⬅️ Moving to previous section:", prev);
        setActiveSection(prev);
    }, [activeSection, sectionFlow, setActiveSection]);

    const handleSaveAndNext = async () => {
        try {
            console.log("💾➡️ handleSaveAndNext clicked", {
                activeSection,
                currentIndex,
                isEditable,
                isReadOnly,
            });

            if (isEditable) {
                await saveReportToBackend?.();
            } else {
                console.log("ℹ️ Readonly mode - skipping save, only navigating next");
            }

            if (activeSection === "observation") {
                setActiveSection("poc");
                return;
            }

            if (activeSection === "poc") {
                const isLastObservation = currentIndex === observations.length - 1;

                if (!isLastObservation) {
                    setCurrentIndex((prev) => prev + 1);
                    setActiveSection("observation");
                    return;
                }

                goNextSection();
                return;
            }

            goNextSection();
        } catch (err) {
            console.error("❌ Save & Next failed:", err);
        }
    };

    const showGlobalFooter = true;
    const isFirst = activeIdx <= 0;

    const handleRejectSubmit = () => {
        console.log("🛑 Reject submit clicked:", rejectRemark);
        handleReject?.(rejectRemark);
        setRejectRemark("");
        setShowRejectModal(false);
    };

    if (!projectData) {
        return <Loader />;
    }

    return (
        <>
            <ReportPageWrapper
                header={
                    <>
                        <div className="bg-white">
                            <div className="py-2">
                                <div className="text-center">
                                    <h4 className="fw-bold mb-0">
                                        Web Application Security Report
                                    </h4>

                                    <div style={{ position: "absolute", right: 0, top: 0, width: 320 }}>
                                        <ReportStepper status={reportStatus} />
                                    </div>
                                </div>

                                <div className="position-relative mt-2 px-3">
                                    <div className="text-center text-muted small">
                                        {new Date(projectData?.createdAt || Date.now()).toLocaleDateString("en-GB")}
                                    </div>

                                    <div className="text-center mt-1">
                                        <span className={`badge ${isEditable ? "bg-success" : "bg-secondary"}`}>
                                            {isEditable ? `Editable by ${actingRole || "CURRENT USER"}` : "Read Only"}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="border-bottom">
                                <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                                    <Nav className="nav nav-tabs tab-style-8">
                                        <Nav.Item className="flex-fill">
                                            <Nav.Link eventKey="report" className="text-center">
                                                Full Report
                                            </Nav.Link>
                                        </Nav.Item>

                                        <Nav.Item className="flex-fill">
                                            <Nav.Link eventKey="observation" className="text-center">
                                                Observations
                                            </Nav.Link>
                                        </Nav.Item>
                                    </Nav>
                                </Tab.Container>
                            </div>
                        </div>
                    </>
                }
                sidebar={
                    activeTab === "report" ? (
                        <SidebarNavigation
                            observations={observations}
                            currentIndex={currentIndex}
                            setCurrentIndex={setCurrentIndex}
                            setSection={setActiveSection}
                            activeSection={activeSection}
                        />
                    ) : undefined
                }
            >
                {activeTab === "observation" && (
                    <ObservationPOCTableView
                        observations={observations}
                        setObservations={setObservations}
                        proofOfConcept={proofOfConcept}
                        setProofOfConcept={setProofOfConcept}
                        saveReportToBackend={saveReportToBackend}
                        handleAddObservation={handleAddObservation}
                        canEdit={permissions.canEdit}
                    />
                )}

                {activeTab === "report" && (
                    <FullReportLayout
                        activeSection={activeSection}
                        reportStatus={reportStatus}
                        handleSaveDraft={handleSaveDraft}
                        handleSubmit={handleSubmit}
                        handleReviewed={handleReviewed}
                        handleApprove={handleApprove}
                        handlePublish={handlePublish}
                        handleArchive={handleArchive}
                        setShowRejectModal={setShowRejectModal}
                        onAddObservationClick={onAddObservationClick}
                        canEdit={permissions.canEdit}
                        permissions={permissions}
                    >
                        {activeSection === "cover" && (
                            <CoverPageSection
                                coverData={coverData}
                                setCoverData={setCoverData}
                                projectData={projectData}
                                readOnly={!permissions.canEdit}
                                canEdit={permissions.canEdit}
                            />
                        )}

                        {activeSection === "document" && (
                            <DocumentControlSection
                                documentData={documentData}
                                setDocumentData={setDocumentData}
                                readOnly={!permissions.canEdit}
                                canEdit={permissions.canEdit}
                            />
                        )}

                        {activeSection === "introduction" && <IntroductionSection />}

                        {activeSection === "engagement" && (
                            <EngagementScopeSection
                                engagementScope={engagementScope}
                                setEngagementScope={setEngagementScope}
                                readOnly={!permissions.canEdit}
                                canEdit={permissions.canEdit}
                            />
                        )}

                        {activeSection === "auditTeam" && (
                            <AuditTeamSection
                                auditTeam={auditTeam}
                                setAuditTeam={setAuditTeam}
                                readOnly={!permissions.canEdit}
                                canEdit={permissions.canEdit}
                            />
                        )}

                        {activeSection === "auditTimeline" && (
                            <AuditTimelineSection
                                auditTimeline={auditTimeline}
                                setAuditTimeline={setAuditTimeline}
                                readOnly={!permissions.canEdit}
                                canEdit={permissions.canEdit}
                            />
                        )}

                        {activeSection === "auditMethodology" && <AuditMethodologySection />}

                        {activeSection === "detailedFindings" && <DetailedTechnicalFindingsSection />}

                        {activeSection === "tools" && (
                            <ToolsUsedSection
                                toolsUsed={toolsUsed}
                                setToolsUsed={setToolsUsed}
                                readOnly={!permissions.canEdit}
                                canEdit={permissions.canEdit}
                            />
                        )}

                        {activeSection === "executive" && (
                            <ExecutiveSummarySection
                                executiveSummary={executiveSummary}
                                setExecutiveSummary={setExecutiveSummary}
                                readOnly={!permissions.canEdit}
                                canEdit={permissions.canEdit}
                            />
                        )}

                        {activeSection === "testCases" && (
                            <TestCasesSection
                                testCases={testCases}
                                setTestCases={setTestCases}
                                readOnly={!permissions.canEdit}
                                canEdit={permissions.canEdit}
                            />
                        )}

                        {activeSection === "observation" && (
                            safeCurrentObservation ? (
                                <ObservationSection
                                    number={currentIndex + 1}
                                    observation={safeCurrentObservation}
                                    onChange={handleObservationChange}
                                    onDelete={() => handleDeleteObservation(safeCurrentObservation.id)}
                                    readOnly={!permissions.canEdit}
                                    canEdit={permissions.canEdit}
                                />
                            ) : (
                                <Card className="border-0 shadow-sm">
                                    <Card.Body>
                                        <p className="mb-0 text-muted">
                                            No observation selected. Add an observation to start editing.
                                        </p>
                                    </Card.Body>
                                </Card>
                            )
                        )}

                        {activeSection === "poc" && (
                            <ProofOfConceptSection
                                number={currentIndex + 1}
                                poc={currentPOC}
                                onChange={handlePOCChange}
                                onDelete={() => handleDeletePOC(currentPOC?.id)}
                                readOnly={!permissions.canEdit}
                                canEdit={permissions.canEdit}
                            />
                        )}

                        {showGlobalFooter && (
                            <PageNavFooter
                                onPrev={goPrevSection}
                                onNext={handleSaveAndNext}
                                disablePrev={isFirst}
                                disableNext={false}
                                nextLabel={permissions.canEdit ? "Save & Next Page" : "Next Page"}
                            />
                        )}
                    </FullReportLayout>
                )}
            </ReportPageWrapper>

            <Modal show={showRejectModal} onHide={() => setShowRejectModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Reject Report Version</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group>
                        <Form.Label>Remark</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={4}
                            value={rejectRemark}
                            onChange={(e) => setRejectRemark(e.target.value)}
                            placeholder="Enter rejection remark..."
                        />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowRejectModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleRejectSubmit}>
                        Reject
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default WebApplicationTemplateView;