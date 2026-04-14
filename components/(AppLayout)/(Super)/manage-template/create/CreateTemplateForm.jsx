"use client";

import React from "react";
import { Card, Form, InputGroup, Row, Col } from "react-bootstrap";
import LoadingButton from "@/components/shared/common/LoadingButton";
import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";

const CreateTemplateForm = ({
    formData = {},
    setFormData,
    isSubmitting,
    onSubmit
}) => {
    const templateTypeOptions = [
        { label: "VAPT", value: "VAPT" },
        { label: "PCI DSS", value: "PCI_DSS" },
        { label: "ISO 27001", value: "ISO_27001" },
        { label: "SOC 2", value: "SOC2" },
        { label: "GDPR", value: "GDPR" },
        { label: "Internal Audit", value: "INTERNAL_AUDIT" },
        { label: "Custom", value: "CUSTOM" },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <Card className="shadow-sm border-0">
            <Card.Body>
                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Template Name</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text>
                                        <i className="ri-file-text-line"></i>
                                    </InputGroup.Text>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter template name"
                                        value={formData.templateName || ""}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                templateName: e.target.value
                                            })
                                        }
                                        required
                                    />
                                </InputGroup>
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Form ID</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text>
                                        <i className="ri-price-tag-3-line"></i>
                                    </InputGroup.Text>
                                    <Form.Control
                                        type="text"
                                        placeholder="PCI_FORM_002"
                                        value={formData.formId || ""}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                formId: e.target.value
                                            })
                                        }
                                        required
                                    />
                                </InputGroup>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Template Type</Form.Label>
                                <InputGroup className="flex-nowrap">
                                    <InputGroup.Text>
                                        <i className="ri-folder-line"></i>
                                    </InputGroup.Text>

                                    <SpkSelect
                                        option={templateTypeOptions}
                                        classNameprefix="Select2"
                                        mainClass="w-100"
                                        value={
                                            templateTypeOptions.find(
                                                (x) => x.value === formData.templateType
                                            ) || null
                                        }
                                        onChange={(v) =>
                                            setFormData({
                                                ...formData,
                                                templateType: v?.value || "",
                                            })
                                        }
                                    />
                                </InputGroup>
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Upload DOCX</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text>
                                        <i className="ri-upload-2-line"></i>
                                    </InputGroup.Text>
                                    <Form.Control
                                        type="file"
                                        accept=".docx"
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                file: e.target.files?.[0] || null
                                            })
                                        }
                                        required
                                    />
                                </InputGroup>
                                {formData.file && (
                                    <small className="text-muted">
                                        Selected: {formData.file.name}
                                    </small>
                                )}
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={12}>
                            <Form.Group className="mb-4">
                                <Form.Label>Description</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text>
                                        <i className="ri-align-left"></i>
                                    </InputGroup.Text>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        placeholder="Enter description"
                                        value={formData.description || ""}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                description: e.target.value
                                            })
                                        }
                                    />
                                </InputGroup>
                            </Form.Group>
                        </Col>
                    </Row>

                    <div className="d-flex justify-content-end">
                        <LoadingButton type="submit" isLoading={isSubmitting}>
                            Save Template
                        </LoadingButton>
                    </div>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default CreateTemplateForm;