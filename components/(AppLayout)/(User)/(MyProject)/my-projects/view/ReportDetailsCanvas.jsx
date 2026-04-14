"use client";

import { Offcanvas, Row, Col, Form, InputGroup } from "react-bootstrap";

const ReportDetailsCanvas = ({ show, onClose, project, version }) => {

    if (!project) return null;

    const reportData = version?.reportData || {};
    console.log("data :", reportData)

    const observationCount = Array.isArray(reportData?.observations)
        ? reportData.observations.length
        : 0;

    const pocCount = Array.isArray(reportData?.proofOfConcept)
        ? reportData.proofOfConcept.length
        : 0;

    const formatDate = (date) =>
        date ? new Date(date).toLocaleDateString("en-GB") : "-";

    return (
        <Offcanvas show={show} onHide={onClose} placement="end" className="w-45">

            {/* HEADER */}
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>Report Details</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>

                {/* 🔹 PROJECT DETAILS */}
                <Row className="p-3 bg-light border rounded mb-3">

                    <Col lg={12}>
                        <h6 className="fw-bold">Project Details</h6>
                    </Col>

                    <Col lg={6} className="mb-3">
                        <Form.Label>Project Name</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-folder-2-line"></i></InputGroup.Text>
                            <Form.Control value={project.projectName || "-"} disabled />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mb-3">
                        <Form.Label>Version</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-git-commit-line"></i></InputGroup.Text>
                            <Form.Control
                                value={`v${version?.versionNumber || "-"}`}
                                disabled
                            />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mb-3">
                        <Form.Label>Template Name</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-layout-grid-line"></i></InputGroup.Text>
                            <Form.Control
                                value={project?.reportTemplateName || "-"}
                                disabled
                            />
                        </InputGroup>
                    </Col>

                    <Col lg={12} className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-file-text-line"></i></InputGroup.Text>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                value={project.description || "No description"}
                                disabled
                            />
                        </InputGroup>
                    </Col>

                </Row>

                {/* 🔹 USERS */}
                <Row className="p-3 bg-light border rounded mb-3">

                    <Col lg={12}>
                        <h6 className="fw-bold">User Roles</h6>
                    </Col>

                    <Col lg={6} className="mb-3">
                        <Form.Label>Creator</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-user-star-line"></i></InputGroup.Text>
                            <Form.Control value={project.creatorName || "-"} disabled />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mb-3">
                        <Form.Label>Reviewer</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-user-search-line"></i></InputGroup.Text>
                            <Form.Control value={project.reviewerName || "-"} disabled />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mb-3">
                        <Form.Label>Approver</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-user-follow-line"></i></InputGroup.Text>
                            <Form.Control value={project.approverName || "-"} disabled />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mb-3">
                        <Form.Label>Publisher</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-user-shared-line"></i></InputGroup.Text>
                            <Form.Control value={project.publisherName || "-"} disabled />
                        </InputGroup>
                    </Col>

                </Row>

                {/* 🔹 DATES */}
                <Row className="p-3 bg-light border rounded mb-3">

                    <Col lg={12}>
                        <h6 className="fw-bold">Timeline</h6>
                    </Col>

                    <Col lg={6} className="mb-3">
                        <Form.Label>Created Date</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-calendar-2-line"></i></InputGroup.Text>
                            <Form.Control value={formatDate(project.createdAt)} disabled />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mb-3">
                        <Form.Label>Updated Date</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-time-line"></i></InputGroup.Text>
                            <Form.Control value={formatDate(project.updatedAt)} disabled />
                        </InputGroup>
                    </Col>

                </Row>

                {/* 🔹 VERSION INFO */}
                <Row className="p-3 bg-light border rounded mb-3">

                    <Col lg={12}>
                        <h6 className="fw-bold">Version Info</h6>
                    </Col>

                    <Col lg={4} className="mb-3">
                        <Form.Label>Status</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-flag-line"></i></InputGroup.Text>
                            <Form.Control value={version?.status || "-"} disabled />
                        </InputGroup>
                    </Col>

                    <Col lg={4} className="mb-3">
                        <Form.Label>Version</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-hashtag"></i></InputGroup.Text>
                            <Form.Control value={version?.versionNumber || "-"} disabled />
                        </InputGroup>
                    </Col>

                    <Col lg={4} className="mb-3">
                        <Form.Label>Version Label</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-price-tag-3-line"></i></InputGroup.Text>
                            <Form.Control value={version?.versionLabel || "-"} disabled />
                        </InputGroup>
                    </Col>

                </Row>

            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default ReportDetailsCanvas;