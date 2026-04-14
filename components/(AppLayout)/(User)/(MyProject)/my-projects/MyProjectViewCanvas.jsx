"use client";

import { PermissionEngine } from "@/access-control/permissionEngine";
import { useEffect, useState } from "react";
import {
    Button,
    Col,
    Form,
    InputGroup,
    Offcanvas,
    Row
} from "react-bootstrap";
import { UpdateProjectAPI } from "@/service/api";
import { useDispatch, useSelector } from "react-redux";
import { getAllProjects } from "@/shared/redux/allProject/thunk";
import { getAllUsersByClient } from "@/shared/redux/allUsersByClient/thunk";
import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";
import toast from "react-hot-toast";

const MyProjectViewCanvas = ({ show, onClose, project }) => {
    const [formData, setFormData] = useState({});
    const dispatch = useDispatch();

    const canEdit = PermissionEngine.canEditProject();

    // 🔥 USERS
    const { data: usersByClient = {}, isLoading: usersLoading } = useSelector(
        (state) => state.UsersByClient || {}
    );

    const userList = usersByClient?.content || [];

    useEffect(() => {
        if (project) {
            setFormData(project);

            // 🔥 fetch users
            if (project?.clientId) {
                dispatch(getAllUsersByClient(project.clientId));
            }
        }
    }, [project, dispatch]);

    if (!show || !project) return null;

    const handleChange = (key, value) => {
        setFormData((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // 🔥 FILTER USERS (same as CreateForm)
    const filteredUsers = userList.filter(
        (u) =>
            !u.roles?.includes("CLIENT_ADMIN") &&
            !u.roles?.includes("SUPER")
    );

    const mapOptions = (list) =>
        list.map((u) => ({
            value: u.userId,
            label: `${u.firstName || ""} ${u.lastName || ""}`,
        }));

    const { creatorId, reviewerId, approverId, publisherId } = formData;

    const creatorOptions = mapOptions(
        filteredUsers.filter(
            (u) =>
                u.userId !== reviewerId &&
                u.userId !== approverId &&
                u.userId !== publisherId
        )
    );

    const reviewerOptions = mapOptions(
        filteredUsers.filter(
            (u) =>
                u.userId !== creatorId &&
                u.userId !== approverId &&
                u.userId !== publisherId
        )
    );

    const approverOptions = mapOptions(
        filteredUsers.filter(
            (u) =>
                u.userId !== creatorId &&
                u.userId !== reviewerId &&
                u.userId !== publisherId
        )
    );

    const publisherOptions = mapOptions(
        filteredUsers.filter(
            (u) =>
                u.userId !== creatorId &&
                u.userId !== reviewerId &&
                u.userId !== approverId
        )
    );

    // 🔥 STATUS ICON MAP
    const getStatusIcon = (status) => {
        const s = status?.toLowerCase();

        if (s === "draft") return "ri-file-edit-line";
        if (s === "in_progress") return "ri-loader-line";
        if (s === "submit_for_review") return "ri-eye-line";
        if (s === "reviewed") return "ri-check-double-line";
        if (s === "approved") return "ri-checkbox-circle-line";
        if (s === "published") return "ri-rocket-line";

        return "ri-flag-line";
    };

    const formatStatus = (status) =>
        status
            ?.toLowerCase()
            .replaceAll("_", " ")
            .replace(/\b\w/g, (c) => c.toUpperCase()) || "";

    // 🔥 SAVE API
    const handleSave = async () => {
        try {
            const payload = {
                projectName: formData.projectName,
                projectCode: formData.projectCode,
                description: formData.description,
                customerId: formData.customerId,
                reportTemplateId: formData.reportTemplateId,

                creatorId: formData.creatorId,
                reviewerId: formData.reviewerId,
                approverId: formData.approverId,
                publisherId: formData.publisherId,

                reviewerCanEdit: formData.reviewerCanEdit,
                approverCanEdit: formData.approverCanEdit,
                publisherCanEdit: formData.publisherCanEdit,

                plannedStartDate: formData.plannedStartDate,
                plannedEndDate: formData.plannedEndDate,
                status: formData.status,
            };

            console.log("🔥 UPDATE PAYLOAD:", payload);

            await UpdateProjectAPI(project.id, payload);

            toast.success("Project updated 🚀");

            dispatch(getAllProjects());
            onClose();

        } catch (err) {
            console.error(err);
            toast.error("Update failed ❌");
        }
    };

    const getStatusColorClass = (status) => {
        const s = status?.toLowerCase();

        if (s === "draft") return "text-danger border-danger";
        if (s === "approved") return "text-success border-success";
        if (s === "reviewed") return "text-warning border-warning";
        if (s === "submit_for_review") return "text-info border-info";

        return "text-secondary border-secondary";
    };

    return (
        <Offcanvas show={show} onHide={onClose} placement="end">
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>Edit Project</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>
                <Row className="g-3">

                    {/* Project Name */}
                    <Col md={6}>
                        <Form.Label>Project Name</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-folder-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                value={formData.projectName || ""}
                                onChange={(e) => handleChange("projectName", e.target.value)}
                                disabled={!canEdit}
                            />
                        </InputGroup>
                    </Col>

                    {/* Project Code */}
                    <Col md={6}>
                        <Form.Label>Project Code</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-code-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                value={formData.projectCode || ""}
                                onChange={(e) => handleChange("projectCode", e.target.value)}
                                disabled={!canEdit}
                            />
                        </InputGroup>
                    </Col>

                    {/* Description */}
                    <Col md={12}>
                        <Form.Label>Description</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-align-left"></i>
                            </InputGroup.Text>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                value={formData.description || ""}
                                onChange={(e) => handleChange("description", e.target.value)}
                                disabled={!canEdit}
                            />
                        </InputGroup>
                    </Col>

                    {/* Start Date */}
                    <Col md={6}>
                        <Form.Label>Start Date</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-calendar-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                type="date"
                                value={formData.plannedStartDate || ""}
                                onChange={(e) => handleChange("plannedStartDate", e.target.value)}
                                disabled={!canEdit}
                            />
                        </InputGroup>
                    </Col>

                    {/* End Date */}
                    <Col md={6}>
                        <Form.Label>End Date</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-calendar-check-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                type="date"
                                value={formData.plannedEndDate || ""}
                                onChange={(e) => handleChange("plannedEndDate", e.target.value)}
                                disabled={!canEdit}
                            />
                        </InputGroup>
                    </Col>

                    {/* STATUS */}
                    <Col md={6}>
                        <Form.Label>Status</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className={getStatusIcon(formData.status)}></i>
                            </InputGroup.Text>
                            <Form.Control
                                value={formatStatus(formData.status)}
                                disabled
                                className={getStatusColorClass(formData.status)}
                            />
                        </InputGroup>
                    </Col>

                    {/* 🔥 DROPDOWNS */}

                    <Col md={6}>
                        <Form.Label>Creator</Form.Label>
                        <SpkSelect
                            option={creatorOptions}
                            value={creatorOptions.find(x => x.value === creatorId)}
                            onChange={(v) => handleChange("creatorId", v?.value || null)}
                            isLoading={usersLoading}
                            isDisabled={!canEdit}
                        />
                    </Col>

                    <Col md={6}>
                        <Form.Label>Reviewer</Form.Label>
                        <SpkSelect
                            option={reviewerOptions}
                            value={reviewerOptions.find(x => x.value === reviewerId)}
                            onChange={(v) => handleChange("reviewerId", v?.value || null)}
                            isLoading={usersLoading}
                            isDisabled={!canEdit}
                        />
                    </Col>

                    <Col md={6}>
                        <Form.Label>Approver</Form.Label>
                        <SpkSelect
                            option={approverOptions}
                            value={approverOptions.find(x => x.value === approverId)}
                            onChange={(v) => handleChange("approverId", v?.value || null)}
                            isLoading={usersLoading}
                            isDisabled={!canEdit}
                        />
                    </Col>

                    <Col md={6}>
                        <Form.Label>Publisher</Form.Label>
                        <SpkSelect
                            option={publisherOptions}
                            value={publisherOptions.find(x => x.value === publisherId)}
                            onChange={(v) => handleChange("publisherId", v?.value || null)}
                            isLoading={usersLoading}
                            isDisabled={!canEdit}
                        />
                    </Col>

                </Row>

                {canEdit && (
                    <div className="d-flex justify-content-end mt-4">
                        <Button onClick={handleSave}>
                            <i className="ri-save-line me-1"></i> Save Changes
                        </Button>
                    </div>
                )}
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default MyProjectViewCanvas;