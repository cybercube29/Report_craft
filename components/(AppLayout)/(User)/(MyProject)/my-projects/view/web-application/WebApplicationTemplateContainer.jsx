"use client";

import { getProjectById } from "@/shared/redux/reportProject/thunk";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import WebApplicationTemplateView from "./WebApplicationTemplateView";
import { createEmptyObservation, createEmptyPOC } from "./constants/reportInitialState";

import {
    GetReportVersionById,
    SaveReportDataAPI,
    ArchiveReportAPI,
    MarkApprovedAPI,
    MarkPublishedAPI,
    MarkReviewedAPI,
    MarkUnderReviewAPI,
    RejectReportAPI,
} from "@/service/api";

import { safeApiCall } from "@/utils/apiHandler";
import toast from "react-hot-toast";
import Loader from "@/shared/layouts-components/loader/loader";
import { resetReportProject } from "@/shared/redux/reportProject/reducer";
import { useUserInfo } from "@/shared/hooks/userInfo/useUserInfo";

const WebApplicationTemplateContainer = () => {
    const dispatch = useDispatch();

    const { data: projectData, isLoading, isLoaded } = useSelector(
        (state) => state.ReportProject || {}
    );

    const { user, userId, clientId, roles, isLoaded: isUserLoaded, isLoading: isUserLoading } = useUserInfo();

    const params = useParams();
    const searchParams = useSearchParams();

    const reportProjectId = params?.id;
    const versionIdFromURL = searchParams?.get("versionId");

    const hasLoadedRef = useRef(false);
    const prevIdRef = useRef();

    const [loading, setLoading] = useState(false);
    const [reportStatus, setReportStatus] = useState("DRAFT");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [activeSection, setActiveSection] = useState("cover");

    const [observations, setObservations] = useState([createEmptyObservation()]);
    const [proofOfConcept, setProofOfConcept] = useState([createEmptyPOC()]);

    const [coverData, setCoverData] = useState({
        releaseDate: "",
        auditType: "",
        auditReportType: "",
        period: ""
    });

    const [documentData, setDocumentData] = useState({
        title: "",
        documentId: "",
        version: "",
        preparedBy: "",
        reviewedBy: "",
        approvedBy: "",
        releasedBy: "",
        releaseDate: "",
        changeHistory: [{ version: "", date: "", remarks: "" }],
        distributionList: [{ name: "", organization: "", designation: "", email: "" }]
    });

    const [engagementScope, setEngagementScope] = useState({
        applications: [{ id: 1, name: "", url: "", version: "" }],
        updatedDate: ""
    });

    const [auditTeam, setAuditTeam] = useState([
        { id: 1, name: "", designation: "", email: "", qualification: "", certListed: "" }
    ]);

    const [auditTimeline, setAuditTimeline] = useState([
        { id: 1, phase: "", timeLine: "" }
    ]);

    const [toolsUsed, setToolsUsed] = useState([
        { id: 1, toolName: "", version: "", licensed: "" }
    ]);

    const [executiveSummary, setExecutiveSummary] = useState([
        { id: 1, affectedAsset: "", title: "", cwe: "", severity: "", recommendation: "", reference: "", newOrRepeat: "" }
    ]);

    const [testCases, setTestCases] = useState([
        { id: 1, testCaseId: "", name: "", cweId: "", description: "" }
    ]);

    // ================= RESET (SMART) =================
    useEffect(() => {
        if (reportProjectId && prevIdRef.current !== reportProjectId) {
            console.log("🔄 Resetting report project state for new projectId:", reportProjectId);
            dispatch(resetReportProject());
            prevIdRef.current = reportProjectId;
            hasLoadedRef.current = false;
        }
    }, [reportProjectId, dispatch]);

    // ================= FETCH PROJECT =================
    useEffect(() => {
        if (reportProjectId && !isLoaded && !isLoading) {
            console.log("📦 Fetching project by id:", reportProjectId);
            dispatch(getProjectById(reportProjectId));
        }
    }, [reportProjectId, dispatch, isLoaded, isLoading]);

    const selectedVersion = useMemo(() => {
        const versions = projectData?.versions || [];
        const resolved =
            versions.find((v) => String(v.id) === String(versionIdFromURL)) ||
            versions.find((v) => v.isLatest) ||
            null;

        console.log("🧩 selectedVersion:", resolved);
        return resolved;
    }, [projectData?.versions, versionIdFromURL]);

    // IMPORTANT:
    // User ne bola ids basically login user ke clientId hoti hain.
    // Agar future me backend userId store kare, bas yeh line change kar dena.
    const loggedInActorId = clientId;

    const resolvedReportVersionId = useMemo(() => {
        const id = versionIdFromURL || selectedVersion?.id || projectData?.versions?.find((v) => v.isLatest)?.id || null;
        console.log("🆔 resolvedReportVersionId:", id);
        return id;
    }, [versionIdFromURL, selectedVersion, projectData?.versions]);

    const currentObservation = observations[currentIndex] || observations[0];

    // ================= FETCH VERSION DATA =================
    useEffect(() => {
        const fetchReport = async () => {
            try {
                if (!resolvedReportVersionId) return;

                console.log("📄 Fetching report version details:", resolvedReportVersionId);
                const res = await GetReportVersionById(resolvedReportVersionId);

                const versionData = res?.data?.data || {};
                const raw = versionData?.reportData;

                console.log("📄 Raw report version response:", versionData);

                setReportStatus(versionData?.status || "DRAFT");

                if (!raw) {
                    console.log("ℹ️ No existing reportData found for version:", resolvedReportVersionId);
                    return;
                }

                const safeParse = (data) => {
                    if (!data) return {};
                    if (typeof data === "object") return data;

                    try {
                        return JSON.parse(data);
                    } catch (e) {
                        console.error("❌ JSON PARSE ERROR:", e);
                        return {};
                    }
                };

                const parsed = safeParse(raw);

                console.log("🔥 Parsed report edit data:", parsed);

                setCoverData(parsed.coverData || {});
                setDocumentData(parsed.documentData || {});
                setEngagementScope(parsed.engagementScope || {});

                setAuditTeam(
                    parsed?.auditTeam?.length
                        ? parsed.auditTeam.map((member, index) => ({
                            id: member.id || index + 1,
                            name: member.name || "",
                            designation: member.designation || "",
                            email: member.email || "",
                            qualification: member.qualification || "",
                            certListed: member.certListed || ""
                        }))
                        : [
                            {
                                id: 1,
                                name: "",
                                designation: "",
                                email: "",
                                qualification: "",
                                certListed: ""
                            }
                        ]
                );

                setAuditTimeline(
                    parsed?.auditTimeline?.length
                        ? parsed.auditTimeline.map((item, index) => ({
                            id: item.id || index + 1,
                            phase: item.phase || "",
                            timeLine:
                                typeof item.timeLine === "object"
                                    ? {
                                        start: item.timeLine?.start || "",
                                        end: item.timeLine?.end || ""
                                    }
                                    : item.timeLine || ""
                        }))
                        : [
                            {
                                id: 1,
                                phase: "",
                                timeLine: ""
                            }
                        ]
                );

                setToolsUsed(
                    parsed?.toolsUsed?.length
                        ? parsed.toolsUsed.map((tool, index) => ({
                            id: tool.id || index + 1,
                            toolName: tool.toolName || tool.name || "",
                            version: tool.version || "",
                            licensed: tool.licensed || ""
                        }))
                        : [
                            {
                                id: 1,
                                toolName: "",
                                version: "",
                                licensed: ""
                            }
                        ]
                );

                setExecutiveSummary(
                    parsed?.executiveSummary?.length
                        ? parsed.executiveSummary.map((item, index) => ({
                            id: item.id || index + 1,
                            affectedAsset: item.affectedAsset || "",
                            title: item.title || "",
                            cwe: item.cwe || "",
                            severity: item.severity || "Low",
                            recommendation: item.recommendation || "",
                            reference: item.reference || "",
                            newOrRepeat: item.newOrRepeat || ""
                        }))
                        : [
                            {
                                id: 1,
                                affectedAsset: "",
                                title: "",
                                cwe: "",
                                severity: "Low",
                                recommendation: "",
                                reference: "",
                                newOrRepeat: ""
                            }
                        ]
                );

                setObservations(
                    parsed?.observations?.length
                        ? parsed.observations.map((obs, index) => ({
                            id: obs.id || Date.now() + index,
                            number: obs.number || String(index + 1).padStart(2, "0"),
                            title: obs.title || "",
                            severity: obs.severity || "",
                            status: obs.status || "",
                            cwe: obs.cwe || "",
                            ease: obs.ease || "",
                            impact: obs.impact || "",
                            url: obs.url || "",
                            parameter: obs.parameter || "",
                            abstract: obs.abstract || "",
                            recommendation: obs.recommendation || "",
                            reference: obs.reference || ""
                        }))
                        : [
                            {
                                id: Date.now(),
                                number: "01",
                                title: "",
                                severity: "",
                                status: "",
                                cwe: "",
                                ease: "",
                                impact: "",
                                url: "",
                                parameter: "",
                                abstract: "",
                                recommendation: "",
                                reference: ""
                            }
                        ]
                );

                setProofOfConcept(
                    parsed?.proofOfConcept?.length
                        ? parsed.proofOfConcept.map((poc, index) => {
                            const pocIndex = poc?.POC_INDEX || index + 1;
                            const rawId = poc?.NUMBER || poc?.number || (index + 1);
                            const pocId = String(rawId).padStart(2, "0");
                            const imageKey = `POC_${pocId}_P${pocIndex}`;

                            return {
                                id: poc.id || Date.now() + index,
                                number: pocId,
                                POC_INDEX: pocIndex,
                                TITLE: poc.TITLE || poc.title || "",
                                DESCRIPTION: poc.DESCRIPTION || poc.description || "",
                                URL: poc.URL || poc.url || "",
                                IMAGE: poc.IMAGE || `{{IMAGE:${imageKey}}}`,
                                [imageKey]: Array.isArray(poc?.[imageKey]) ? poc[imageKey] : []
                            };
                        })
                        : [
                            {
                                id: Date.now(),
                                number: "01",
                                POC_INDEX: 1,
                                TITLE: "",
                                DESCRIPTION: "",
                                URL: "",
                                IMAGE: "{{IMAGE:POC_01_P1}}",
                                POC_01_P1: []
                            }
                        ]
                );

                setTestCases(
                    parsed?.testCases?.length
                        ? parsed.testCases.map((item, index) => ({
                            id: item.id || index + 1,
                            testCaseId: item.testCaseId || "",
                            name: item.name || "",
                            cweId: item.cweId || "",
                            description: item.description || ""
                        }))
                        : [
                            {
                                id: 1,
                                testCaseId: "",
                                name: "",
                                cweId: "",
                                description: ""
                            }
                        ]
                );
            } catch (err) {
                console.error("❌ FETCH REPORT VERSION ERROR:", err);
            }
        };

        if (!hasLoadedRef.current && resolvedReportVersionId) {
            hasLoadedRef.current = true;
            fetchReport();
        }
    }, [resolvedReportVersionId]);

    // ================= AUTO-FILL FROM PROJECT =================
    useEffect(() => {
        if (!projectData) return;

        const formatDate = (date) => (date ? new Date(date).toISOString().split("T")[0] : "");

        setCoverData((prev) => ({
            ...prev,
            releaseDate: prev.releaseDate || formatDate(projectData?.reportReleaseDate),
            auditType: prev.auditType || projectData?.projectName || "",
            auditReportType: prev.auditReportType || (projectData?.status ? projectData.status.toUpperCase() : ""),
            period:
                prev.period ||
                (projectData?.plannedStartDate && projectData?.plannedEndDate
                    ? `${formatDate(projectData.plannedStartDate)} - ${formatDate(projectData.plannedEndDate)}`
                    : "")
        }));
    }, [projectData]);

    useEffect(() => {
        if (!projectData) return;

        setDocumentData((prev) => ({
            ...prev,
            title: prev.title || projectData?.projectName || "",
            documentId: prev.documentId || projectData?.projectCode || String(projectData?.id || ""),
            version: prev.version || "v1.0",
            preparedBy: prev.preparedBy || projectData?.createdByName || "",
            reviewedBy: prev.reviewedBy || projectData?.reviewerName || "",
            approvedBy: prev.approvedBy || projectData?.approverName || "",
            releasedBy: prev.releasedBy || projectData?.publisherName || projectData?.approverName || "",
            changeHistory:
                prev.changeHistory?.length
                    ? prev.changeHistory
                    : [{ version: "v1.0", date: "", remarks: "Initial Draft" }],
            distributionList:
                prev.distributionList?.length
                    ? prev.distributionList
                    : [{ name: "", organization: "", designation: "", email: "" }]
        }));
    }, [projectData]);

    useEffect(() => {
        if (!projectData) return;

        const formatDate = (date) => (date ? new Date(date).toISOString().split("T")[0] : "");

        setEngagementScope((prev) => ({
            ...prev,
            applications:
                prev.applications?.length && prev.applications[0]?.name
                    ? prev.applications
                    : [
                        {
                            id: 1,
                            name: projectData?.projectName || "",
                            url: projectData?.targetUrl || "",
                            version: projectData?.version || "v1.0"
                        }
                    ],
            updatedDate: prev.updatedDate || formatDate(projectData?.updatedAt || projectData?.createdAt)
        }));
    }, [projectData]);

    useEffect(() => {
        if (!projectData) return;

        setAuditTeam((prev) =>
            prev?.length && prev[0]?.name
                ? prev
                : [
                    {
                        id: 1,
                        name: projectData?.createdByName || "",
                        designation: "Auditor",
                        email: projectData?.createdByEmail || "",
                        qualification: "",
                        certListed: ""
                    }
                ]
        );
    }, [projectData]);

    useEffect(() => {
        if (!projectData) return;

        const formatDate = (date) => (date ? new Date(date).toISOString().split("T")[0] : "");

        setAuditTimeline((prev) =>
            prev?.length && prev[0]?.phase
                ? prev
                : [
                    {
                        id: 1,
                        phase: "Planning",
                        timeLine:
                            projectData?.plannedStartDate && projectData?.plannedEndDate
                                ? `${formatDate(projectData.plannedStartDate)} - ${formatDate(projectData.plannedEndDate)}`
                                : ""
                    }
                ]
        );
    }, [projectData]);

    useEffect(() => {
        if (!projectData) return;

        setToolsUsed((prev) =>
            prev?.length && prev[0]?.toolName
                ? prev
                : [{ id: 1, toolName: "", version: "", licensed: "" }]
        );
    }, [projectData]);

    useEffect(() => {
        if (!projectData) return;

        setExecutiveSummary((prev) =>
            prev?.length && prev[0]?.title
                ? prev
                : [
                    {
                        id: 1,
                        affectedAsset: projectData?.targetUrl || "",
                        title: "",
                        cwe: "",
                        severity: "Low",
                        recommendation: "",
                        reference: "",
                        newOrRepeat: ""
                    }
                ]
        );
    }, [projectData]);

    useEffect(() => {
        if (!projectData) return;

        setObservations((prev) =>
            prev?.length && prev[0]?.title
                ? prev
                : [
                    {
                        id: Date.now(),
                        number: "01",
                        title: "",
                        severity: "",
                        status: "",
                        cwe: "",
                        ease: "",
                        impact: "",
                        url: projectData?.targetUrl || "",
                        parameter: "",
                        abstract: "",
                        recommendation: "",
                        reference: ""
                    }
                ]
        );
    }, [projectData]);

    useEffect(() => {
        if (!projectData) return;

        setProofOfConcept((prev) =>
            prev?.length && prev[0]?.TITLE
                ? prev
                : [
                    {
                        id: Date.now(),
                        number: "01",
                        POC_INDEX: 1,
                        TITLE: "",
                        DESCRIPTION: "",
                        URL: projectData?.targetUrl || "",
                        IMAGE: "{{IMAGE:POC_01_P1}}",
                        POC_01_P1: []
                    }
                ]
        );
    }, [projectData]);

    useEffect(() => {
        if (!projectData) return;

        setTestCases((prev) =>
            prev?.length && prev[0]?.testCaseId
                ? prev
                : [{ id: 1, testCaseId: "", name: "", cweId: "", description: "" }]
        );
    }, [projectData]);

    // ================= PERMISSIONS =================
    const permissions = useMemo(() => {
        const currentStatus = reportStatus || selectedVersion?.status || "DRAFT";

        const creatorId = selectedVersion?.creatorId ?? projectData?.creatorId ?? null;
        const reviewerId = selectedVersion?.reviewerId ?? projectData?.reviewerId ?? null;
        const approverId = selectedVersion?.approverId ?? projectData?.approverId ?? null;
        const publisherId = selectedVersion?.publisherId ?? projectData?.publisherId ?? null;

        // 🔥 first test with userId
        const loggedInActorId = userId;

        const isCreator = String(loggedInActorId) === String(creatorId);
        const isReviewer = String(loggedInActorId) === String(reviewerId);
        const isApprover = String(loggedInActorId) === String(approverId);
        const isPublisher = String(loggedInActorId) === String(publisherId);

        const computedPermissions = {
            canView: true,
            canEdit:
                (currentStatus === "DRAFT" && isCreator) ||
                (currentStatus === "REJECTED" && isCreator) ||
                (currentStatus === "UNDER_REVIEW" && isReviewer) ||
                (currentStatus === "REVIEWED" && isApprover) ||
                (currentStatus === "APPROVED" && isPublisher),

            canSaveDraft: currentStatus === "DRAFT" && isCreator,
            canSubmit: (currentStatus === "DRAFT" || currentStatus === "REJECTED") && isCreator,
            canReview: currentStatus === "UNDER_REVIEW" && isReviewer,
            canApprove: currentStatus === "REVIEWED" && isApprover,
            canPublish: currentStatus === "APPROVED" && isPublisher,
            canReject:
                (currentStatus === "UNDER_REVIEW" && isReviewer) ||
                (currentStatus === "REVIEWED" && isApprover) ||
                (currentStatus === "APPROVED" && isPublisher),
            canArchive: false,
            isReadOnly: true,
        };

        computedPermissions.isReadOnly = !computedPermissions.canEdit;

        console.log("🔐 FINAL DEBUG", {
            currentStatus,
            loggedInActorId,
            userId,
            clientId,
            creatorId,
            reviewerId,
            approverId,
            publisherId,
            isCreator,
            isReviewer,
            isApprover,
            isPublisher,
            computedPermissions,
        });

        return computedPermissions;
    }, [reportStatus, selectedVersion, projectData, userId, clientId]);

    // ================= BUILD PAYLOAD =================
    const buildPayload = useCallback(() => {
        const payload = {
            output_name: "Web Application Security Testing Initial Report v1.0",
            reportStatus,
            data: {
                coverData,
                documentData,
                engagementScope,
                auditTeam,
                auditTimeline,
                toolsUsed,
                executiveSummary,
                observations,
                proofOfConcept,
                testCases
            }
        };

        console.log("🧱 buildPayload:", payload);
        return payload;
    }, [
        reportStatus,
        coverData,
        documentData,
        engagementScope,
        auditTeam,
        auditTimeline,
        toolsUsed,
        executiveSummary,
        observations,
        proofOfConcept,
        testCases
    ]);

    // ================= SAVE =================
    const saveReportToBackend = useCallback(
        async (status = reportStatus, overrideData = {}) => {
            console.log("💾 saveReportToBackend called with:", { status, overrideData, permissions });

            if (!permissions.canEdit) {
                console.warn("⛔ Save blocked. User has no edit permission.");
                toast.error("You do not have permission to edit this report version.");
                return;
            }

            if (!resolvedReportVersionId) {
                console.error("❌ No report version id found for save");
                toast.error("Report version not found ❌");
                return;
            }

            const payload = {
                ...buildPayload().data,
                ...overrideData,
            };

            const finalPayload = {
                reportData: JSON.stringify(payload)
            };

            console.log("📤 Saving report payload:", {
                resolvedReportVersionId,
                finalPayload,
            });

            return await safeApiCall(
                () => SaveReportDataAPI(resolvedReportVersionId, finalPayload),
                {
                    successMessage: "Report saved successfully 💾",
                    onSuccess: () => {
                        console.log("✅ Save success. Updating local reportStatus to:", status);
                        setReportStatus(status);
                    },
                }
            );
        },
        [permissions, resolvedReportVersionId, buildPayload, reportStatus]
    );

    const handleWorkflowAction = useCallback(
        async (action, remarks = "") => {
            console.log("🔁 handleWorkflowAction called:", {
                action,
                remarks,
                resolvedReportVersionId,
                permissions,
                reportStatus,
            });

            if (!resolvedReportVersionId) {
                toast.error("Report version not found ❌");
                return;
            }

            const permissionChecks = {
                UNDER_REVIEW: permissions.canSubmit,
                REVIEWED: permissions.canReview,
                APPROVED: permissions.canApprove,
                PUBLISHED: permissions.canPublish,
                REJECTED: permissions.canReject,
                ARCHIVED: permissions.canArchive,
            };

            if (!permissionChecks[action]) {
                console.warn(`⛔ Workflow action blocked for action=${action}`);
                toast.error(`You do not have permission to move this version to ${action}.`);
                return;
            }

            const apiMap = {
                UNDER_REVIEW: () => MarkUnderReviewAPI(resolvedReportVersionId),
                REVIEWED: () => MarkReviewedAPI(resolvedReportVersionId),
                APPROVED: () => MarkApprovedAPI(resolvedReportVersionId),
                PUBLISHED: () => MarkPublishedAPI(resolvedReportVersionId),
                REJECTED: () => RejectReportAPI(resolvedReportVersionId, remarks),
                ARCHIVED: () => ArchiveReportAPI(resolvedReportVersionId),
            };

            await safeApiCall(apiMap[action], {
                successMessage: `Status → ${action} ✅`,
                onSuccess: async () => {
                    console.log("✅ Workflow API success. Refetching version status...");
                    const res = await GetReportVersionById(resolvedReportVersionId);
                    const latestStatus = res?.data?.data?.status || action;
                    console.log("📥 Latest status after workflow:", latestStatus);
                    setReportStatus(latestStatus);
                }
            });
        },
        [permissions, resolvedReportVersionId, reportStatus]
    );

    const handleSaveDraft = useCallback(() => {
        console.log("📝 handleSaveDraft clicked");
        if (!permissions.canSaveDraft) {
            toast.error("Only the creator can save this version as draft.");
            return;
        }
        return saveReportToBackend("DRAFT");
    }, [permissions, saveReportToBackend]);

    const handleSubmit = useCallback(async () => {
        console.log("📨 handleSubmit clicked", { loading, reportStatus, permissions });

        if (!permissions.canSubmit) {
            toast.error("Only the creator can submit this version for review.");
            return;
        }

        if (loading) return;

        setLoading(true);

        try {
            if (reportStatus === "DRAFT" || reportStatus === "REJECTED") {
                await saveReportToBackend(reportStatus);
            }

            await new Promise((r) => setTimeout(r, 1200));
            await handleWorkflowAction("UNDER_REVIEW");
        } catch (err) {
            console.error("❌ handleSubmit error:", err);
        } finally {
            setLoading(false);
        }
    }, [permissions, loading, reportStatus, saveReportToBackend, handleWorkflowAction]);

    const handleReviewed = useCallback(() => {
        console.log("👀 handleReviewed clicked");
        if (!permissions.canReview) {
            toast.error("Only the assigned reviewer can mark this version as reviewed.");
            return;
        }
        return handleWorkflowAction("REVIEWED");
    }, [permissions, handleWorkflowAction]);

    const handleApprove = useCallback(() => {
        console.log("✅ handleApprove clicked");
        if (!permissions.canApprove) {
            toast.error("Only the assigned approver can approve this version.");
            return;
        }
        return handleWorkflowAction("APPROVED");
    }, [permissions, handleWorkflowAction]);

    const handlePublish = useCallback(() => {
        console.log("🚀 handlePublish clicked");
        if (!permissions.canPublish) {
            toast.error("Only the assigned publisher can publish this version.");
            return;
        }
        return handleWorkflowAction("PUBLISHED");
    }, [permissions, handleWorkflowAction]);

    const handleReject = useCallback((remark) => {
        console.log("🛑 handleReject clicked with remark:", remark);
        if (!permissions.canReject) {
            toast.error("You do not have permission to reject this version.");
            return;
        }
        return handleWorkflowAction("REJECTED", remark);
    }, [permissions, handleWorkflowAction]);

    const handleArchive = useCallback(() => {
        console.log("📦 handleArchive clicked");
        if (!permissions.canArchive) {
            toast.error("Archive action is not allowed.");
            return;
        }
        return handleWorkflowAction("ARCHIVED");
    }, [permissions, handleWorkflowAction]);

    // ================= OBS / POC HANDLERS =================
    const handleAddObservation = useCallback(() => {
        console.log("➕ handleAddObservation clicked", { canEdit: permissions.canEdit });

        if (!permissions.canEdit) {
            toast.error("You do not have permission to add observation in this version.");
            return;
        }

        setObservations((prev) => {
            const newNumber = String(prev.length + 1).padStart(2, "0");
            const updated = [
                ...prev,
                {
                    id: Date.now(),
                    number: newNumber,
                    title: "",
                    severity: "",
                    status: "",
                    cwe: "",
                    ease: "",
                    impact: "",
                    url: "",
                    parameter: "",
                    abstract: "",
                    recommendation: "",
                    reference: ""
                }
            ];

            console.log("🆕 Observation list after add:", updated);
            return updated;
        });
    }, [permissions.canEdit]);

    const handleObservationChange = useCallback((id, field, value) => {
        if (!permissions.canEdit) {
            console.warn("⛔ Observation change blocked");
            return;
        }

        console.log("✏️ handleObservationChange:", { id, field, value });

        setObservations((prev) =>
            prev.map((obs) =>
                obs.id === id ? { ...obs, [field]: value } : obs
            )
        );
    }, [permissions.canEdit]);

    const handleDeleteObservation = useCallback((id) => {
        console.log("🗑️ handleDeleteObservation:", { id, canEdit: permissions.canEdit });

        if (!permissions.canEdit) {
            toast.error("You do not have permission to delete this observation.");
            return;
        }

        setObservations((prev) => prev.filter((obs) => obs.id !== id));
    }, [permissions.canEdit]);

    const handleDeletePOC = useCallback((id) => {
        console.log("🗑️ handleDeletePOC:", { id, canEdit: permissions.canEdit });

        if (!permissions.canEdit) {
            toast.error("You do not have permission to delete this POC.");
            return;
        }

        setProofOfConcept((prev) => prev.filter((poc) => poc.id !== id));
    }, [permissions.canEdit]);

    // const handlePOCChange = useCallback((id, field, value) => {
    //     if (!permissions.canEdit) {
    //         console.warn("⛔ POC change blocked");
    //         return;
    //     }

    //     console.log("🖼️ handlePOCChange:", { id, field, value });

    //     setProofOfConcept((prev) =>
    //         prev.map((poc) =>
    //             poc.id === id ? { ...poc, [field]: value } : poc
    //         )
    //     );
    // }, [permissions.canEdit]);

    // 🔥 UPDATED: function value support (DO NOT BREAK OLD FLOW)
    const handlePOCChange = (id, field, value) => {
        setProofOfConcept(prev =>
            prev.map(poc => {
                if (poc.id !== id) return poc;

                const newValue =
                    typeof value === "function"
                        ? value(poc[field])
                        : value;

                return {
                    ...poc,
                    [field]: newValue
                };
            })
        );
    };

    // 🔥 ADD THIS (NEW)
    const handleImageUpload = async (e, pocId, imageKey) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            const formData = new FormData();
            formData.append("file", file);

            const res = await uploadReportFileAPI(formData);

            const filePath = res?.data?.data?.filePath;

            console.log("✅ Uploaded filePath:", filePath);

            if (!filePath) return;

            // 🔥 IMPORTANT: append into array
            onChange(pocId, imageKey, (prev = []) => [
                ...prev,
                filePath
            ]);

        } catch (err) {
            console.error(err);
        }
    };

    // ================= LOADER =================
    if (!isLoaded || isLoading || isUserLoading || !isUserLoaded) {
        console.log("⏳ Loader shown", {
            projectLoaded: isLoaded,
            projectLoading: isLoading,
            userLoaded: isUserLoaded,
            userLoading: isUserLoading,
        });
        return <Loader />;
    }

    return (
        <>
            {loading && <Loader />}

            <WebApplicationTemplateView
                reportStatus={reportStatus}
                setReportStatus={setReportStatus}
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                observations={observations}
                setObservations={setObservations}
                proofOfConcept={proofOfConcept}
                setProofOfConcept={setProofOfConcept}
                handlePOCChange={handlePOCChange}
                currentIndex={currentIndex}
                setCurrentIndex={setCurrentIndex}
                coverData={coverData}
                setCoverData={setCoverData}
                documentData={documentData}
                setDocumentData={setDocumentData}
                engagementScope={engagementScope}
                setEngagementScope={setEngagementScope}
                auditTeam={auditTeam}
                setAuditTeam={setAuditTeam}
                auditTimeline={auditTimeline}
                setAuditTimeline={setAuditTimeline}
                toolsUsed={toolsUsed}
                setToolsUsed={setToolsUsed}
                executiveSummary={executiveSummary}
                setExecutiveSummary={setExecutiveSummary}
                testCases={testCases}
                setTestCases={setTestCases}
                currentObservation={currentObservation}
                handleAddObservation={handleAddObservation}
                handleObservationChange={handleObservationChange}
                handleDeleteObservation={handleDeleteObservation}
                handleDeletePOC={handleDeletePOC}
                projectData={projectData}
                handleSaveDraft={handleSaveDraft}
                handleSubmit={handleSubmit}
                handlePublish={handlePublish}
                handleReviewed={handleReviewed}
                handleApprove={handleApprove}
                handleReject={handleReject}
                handleArchive={handleArchive}
                saveReportToBackend={saveReportToBackend}
                permissions={permissions}

                handleImageUpload={handleImageUpload}
            />
        </>
    );
};

export default WebApplicationTemplateContainer;