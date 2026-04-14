"use client";

import { Offcanvas, Form, InputGroup, Image, Row, Col } from "react-bootstrap";
import { useEffect, useState } from "react";
import SpkButton from "@/shared/@spk-reusable-components/reusable-uielements/spk-button";
import { getReportFileStreamAPI } from "@/service/api";

const ObservationPOCCanvas = ({
    show,
    onClose,
    formData,
    setFormData,
    handleSave,
    previewImage,
    setPreviewImage,
    saving
}) => {

    const [imageMap, setImageMap] = useState({});
    const [loading, setLoading] = useState(false);

    // ================= IMAGE LOAD =================
    useEffect(() => {
        let urls = [];

        const loadImages = async () => {
            setLoading(true);

            const newMap = {};

            const poc = formData?.poc || {};

            for (const key of Object.keys(poc)) {
                if (!key.startsWith("POC_")) continue;

                const images = poc[key];
                if (!Array.isArray(images)) continue;

                for (let i = 0; i < images.length; i++) {
                    const img = images[i];
                    if (!img?.path) continue;

                    try {
                        const res = await getReportFileStreamAPI(img.path);
                        const blob = res?.data || res;

                        if (!(blob instanceof Blob)) continue;

                        const url = URL.createObjectURL(blob);

                        urls.push(url);
                        newMap[`${key}-${i}`] = url;

                    } catch (err) {
                        console.error("❌ image load fail", err);
                    }
                }
            }

            setImageMap(newMap);
            setLoading(false);
        };

        loadImages();

        return () => {
            urls.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [formData]);

    // ================= RENDER =================
    return (
        <>
            <Offcanvas
                show={show}
                onHide={onClose}
                placement="end"
                style={{ width: "600px" }}
            >
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>
                        Observation + Proof of Concept
                    </Offcanvas.Title>
                </Offcanvas.Header>

                <Offcanvas.Body>

                    <Row className="g-3">

                        {/* TITLE */}
                        <Col md={12}>
                            <Form.Group>
                                <Form.Label>Title</Form.Label>
                                <Form.Control
                                    value={formData.observation?.title || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                title: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        {/* SEVERITY */}
                        <Col md={3}>
                            <Form.Group>
                                <Form.Label>Severity</Form.Label>
                                <Form.Select
                                    value={formData.observation?.severity || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                severity: e.target.value
                                            }
                                        }))
                                    }
                                >
                                    <option value="">Select</option>
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                    <option>Critical</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* STATUS */}
                        <Col md={3}>
                            <Form.Group>
                                <Form.Label>Status</Form.Label>
                                <Form.Select
                                    value={formData.observation?.status || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                status: e.target.value
                                            }
                                        }))
                                    }
                                >
                                    <option value="">Select</option>
                                    <option>Open</option>
                                    <option>Closed</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* CWE */}
                        <Col md={3}>
                            <Form.Group>
                                <Form.Label>CWE</Form.Label>
                                <Form.Control
                                    value={formData.observation?.cwe || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                cwe: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        {/* EASE */}
                        <Col md={3}>
                            <Form.Group>
                                <Form.Label>Ease of Exploit</Form.Label>
                                <Form.Select
                                    value={formData.observation?.ease || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                ease: e.target.value
                                            }
                                        }))
                                    }
                                >
                                    <option value="">Select</option>
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* URL */}
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>URL</Form.Label>
                                <Form.Control
                                    value={formData.observation?.url || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                url: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        {/* PARAMETER */}
                        <Col md={2}>
                            <Form.Group>
                                <Form.Label>Parameter</Form.Label>
                                <Form.Control
                                    value={formData.observation?.parameter || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                parameter: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        {/* REFERENCE */}
                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>Reference</Form.Label>
                                <Form.Control
                                    value={formData.observation?.reference || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                reference: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        {/* ABSTRACT */}
                        <Col xs={12}>
                            <Form.Group>
                                <Form.Label>Abstract</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={2}
                                    value={formData.observation?.abstract || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                abstract: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        {/* IMPACT */}
                        <Col xs={12}>
                            <Form.Group>
                                <Form.Label>Impact</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={2}
                                    value={formData.observation?.impact || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                impact: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        {/* RECOMMENDATION */}
                        <Col xs={12}>
                            <Form.Group>
                                <Form.Label>Recommendation</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={2}
                                    value={formData.observation?.recommendation || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            observation: {
                                                ...prev.observation,
                                                recommendation: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>


                        {/* ================= POC ================= */}
                        <Col xs={12}>
                            <h5 className="fw-bold mt-4">Proof of Concept</h5>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>Title</Form.Label>
                                <Form.Control
                                    value={formData.poc?.TITLE || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            poc: {
                                                ...prev.poc,
                                                TITLE: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>URL</Form.Label>
                                <Form.Control
                                    value={formData.poc?.URL || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            poc: {
                                                ...prev.poc,
                                                URL: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        <Col xs={12}>
                            <Form.Group>
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    value={formData.poc?.DESCRIPTION || ""}
                                    onChange={(e) =>
                                        setFormData(prev => ({
                                            ...prev,
                                            poc: {
                                                ...prev.poc,
                                                DESCRIPTION: e.target.value
                                            }
                                        }))
                                    }
                                />
                            </Form.Group>
                        </Col>

                        <Col xs={12}>
                            <Form.Label className="fw-semibold mb-2">
                                <i className="ri-image-line me-1"></i> Proof Images
                            </Form.Label>

                            <div
                                className="border rounded p-3 bg-light"
                                style={{ minHeight: 160 }}
                            >
                                {loading ? (
                                    <div className="text-center text-muted py-4">
                                        Loading images...
                                    </div>
                                ) : Object.keys(imageMap).length === 0 ? (
                                    <div className="text-center text-muted py-4">
                                        No Images Available 📭
                                    </div>
                                ) : (
                                    <div className="d-flex flex-wrap gap-3 justify-content-start">
                                        {Object.entries(imageMap).map(([key, src]) => (
                                            <div
                                                key={key}
                                                style={{
                                                    border: "1px solid #e5e7eb",
                                                    borderRadius: "8px",
                                                    overflow: "hidden",
                                                    cursor: "pointer",
                                                    transition: "0.2s",
                                                }}
                                                onClick={() => setPreviewImage(src)}
                                                onMouseEnter={(e) =>
                                                    (e.currentTarget.style.transform = "scale(1.05)")
                                                }
                                                onMouseLeave={(e) =>
                                                    (e.currentTarget.style.transform = "scale(1)")
                                                }
                                            >
                                                <img
                                                    src={src}
                                                    alt="POC"
                                                    style={{
                                                        width: "110px",
                                                        height: "80px",
                                                        objectFit: "cover",
                                                        display: "block"
                                                    }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </Col>

                        {/* SAVE */}
                        <Col xs={12} className="text-end mt-3">
                            <SpkButton
                                Buttonvariant="primary"
                                onClick={handleSave}
                                disabled={saving}
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </SpkButton>
                        </Col>

                    </Row>

                </Offcanvas.Body>
            </Offcanvas>

            {/* IMAGE PREVIEW */}
            <Offcanvas
                show={!!previewImage}
                onHide={() => setPreviewImage(null)}
                placement="end"
            >
                <Offcanvas.Body className="text-center">
                    <Image src={previewImage} fluid />
                </Offcanvas.Body>
            </Offcanvas>
        </>
    );
};

export default ObservationPOCCanvas;