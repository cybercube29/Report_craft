"use client";

import { useEffect, useState } from "react";
import { Offcanvas, Form, Button, Card, InputGroup } from "react-bootstrap";
import { UpdateReportTemplateAPI } from "@/service/api";
import toast from "react-hot-toast";

const TemplateViewCanvas = ({ show, onClose, template, onUpdate }) => {
    const [formData, setFormData] = useState({});

    useEffect(() => {
        if (template) {
            setFormData(template);
        }
    }, [template]);

    if (!template) return null;

    const handleSave = async () => {
        try {
            if (!formData.id) {
                toast.error("Template ID missing ❌");
                return;
            }

            // ✅ SAME STRUCTURE AS CREATE
            const payload = {
                templateName: formData.name?.trim(),
                templateType: formData.type,
                formId: formData.version?.trim(),
                description: formData.description?.trim() || "",
                status: formData.status || "ACTIVE", // 🔥 added
            };

            const multipartData = new FormData();

            // ✅ SAME AS CREATE (IMPORTANT)
            multipartData.append(
                "data",
                new Blob([JSON.stringify(payload)], {
                    type: "application/json",
                })
            );

            // ⚠️ file optional (agar update me allow ho)
            // multipartData.append("file", formData.file);

            console.log("🔥 UPDATE PAYLOAD:", payload);

            const response = await UpdateReportTemplateAPI(
                formData.id,
                multipartData
            );

            console.log("🔥 UPDATE RESPONSE:", response);

            if (response?.data?.success) {
                toast.success("Template updated 🚀");

                // ✅ parent update
                onUpdate?.({
                    ...formData,
                    ...payload,
                });

                onClose();
            } else {
                toast.error(
                    response?.data?.errors?.[0] ||
                    response?.data?.message ||
                    "Update failed ❌"
                );
            }

        } catch (error) {
            console.error("🔥 UPDATE ERROR:", error);
            toast.error("Something went wrong while updating");
        }
    };

    const templateTypeOptions = [
        { label: "VAPT", value: "VAPT" },
        { label: "PCI DSS", value: "PCI_DSS" },
        { label: "ISO 27001", value: "ISO_27001" },
        { label: "SOC 2", value: "SOC2" },
        { label: "GDPR", value: "GDPR" },
        { label: "Internal Audit", value: "INTERNAL_AUDIT" },
        { label: "Custom", value: "CUSTOM" },
    ];
    return (
        <Offcanvas show={show} onHide={onClose} placement="end" className="w-45">
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>View / Edit Template</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>
                <Card className="shadow-sm border-0">
                    <Card.Body>

                        {/* TEMPLATE NAME */}
                        <Form.Group className="mb-3">
                            <Form.Label>Template Name</Form.Label>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="ri-file-text-line"></i>
                                </InputGroup.Text>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter template name"
                                    value={formData.name || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, name: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>

                        {/* FORM ID */}
                        <Form.Group className="mb-3">
                            <Form.Label>Form ID</Form.Label>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="ri-barcode-line"></i>
                                </InputGroup.Text>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter form ID"
                                    value={formData.version || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, version: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>

                        {/* TYPE */}
                        <Form.Group className="mb-3">
                            <Form.Label>Template Type</Form.Label>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="ri-folder-line"></i>
                                </InputGroup.Text>
                                <Form.Select
                                    value={formData.type || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, type: e.target.value })
                                    }
                                >
                                    <option value="">Select Type</option>
                                    {templateTypeOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </Form.Select>
                            </InputGroup>
                        </Form.Group>

                        {/* STATUS */}
                        <Form.Group className="mb-3">
                            <Form.Label>Status</Form.Label>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="ri-toggle-line"></i>
                                </InputGroup.Text>
                                <Form.Select
                                    value={formData.status || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, status: e.target.value })
                                    }
                                >
                                    <option value="">Select Status</option>
                                    <option value="ACTIVE">Active</option>
                                    <option value="INACTIVE">Inactive</option>
                                </Form.Select>
                            </InputGroup>
                        </Form.Group>

                        {/* DESCRIPTION */}
                        <Form.Group className="mb-3">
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
                                        setFormData({ ...formData, description: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>

                        {/* SAVE BUTTON */}
                        <div className="d-flex justify-content-end">
                            <Button onClick={handleSave}>
                                Save Changes
                            </Button>
                        </div>

                    </Card.Body>
                </Card>
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default TemplateViewCanvas;