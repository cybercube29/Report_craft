"use client";

import { Form, Row, Col, Button } from "react-bootstrap";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";

const ObservationSection = ({
    number,
    observation,
    onChange,
    onDelete
}) => {

    const handleFieldChange = (field, value) => {
        onChange(observation.id, field, value);
    };

    return (
        <SectionCard
            title={`Observation ${observation.number}: ${observation.title || "Untitled"}`}
        >

            <div className="text-end mb-3">
                <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={onDelete}
                >
                    Delete Observation
                </Button>
            </div>

            <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Control
                    value={observation.title || ""}
                    onChange={(e) =>
                        handleFieldChange("title", e.target.value)
                    }
                />
            </Form.Group>

            <Row>
                <Col md={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Severity</Form.Label>
                        <Form.Select
                            value={observation.severity || ""}
                            onChange={(e) =>
                                handleFieldChange("severity", e.target.value)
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

                <Col md={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Status</Form.Label>
                        <Form.Control
                            value={observation.status || ""}
                            onChange={(e) =>
                                handleFieldChange("status", e.target.value)
                            }
                        />
                    </Form.Group>
                </Col>

                <Col md={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Ease of Exploit</Form.Label>
                        <Form.Control
                            value={observation.ease || ""}
                            onChange={(e) =>
                                handleFieldChange("ease", e.target.value)
                            }
                        />
                    </Form.Group>
                </Col>
            </Row>

            <Form.Group className="mb-3">
                <Form.Label>CWE</Form.Label>
                <Form.Control
                    value={observation.cwe || ""}
                    onChange={(e) =>
                        handleFieldChange("cwe", e.target.value)
                    }
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>URL</Form.Label>
                <Form.Control
                    value={observation.url || ""}
                    onChange={(e) =>
                        handleFieldChange("url", e.target.value)
                    }
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Parameter</Form.Label>
                <Form.Control
                    value={observation.parameter || ""}
                    onChange={(e) =>
                        handleFieldChange("parameter", e.target.value)
                    }
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Abstract</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    value={observation.abstract || ""}
                    onChange={(e) =>
                        handleFieldChange("abstract", e.target.value)
                    }
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Impact</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    value={observation.impact || ""}
                    onChange={(e) =>
                        handleFieldChange("impact", e.target.value)
                    }
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Recommendation</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    value={observation.recommendation || ""}
                    onChange={(e) =>
                        handleFieldChange("recommendation", e.target.value)
                    }
                />
            </Form.Group>

            <Form.Group>
                <Form.Label>Reference</Form.Label>
                <Form.Control
                    value={observation.reference || ""}
                    onChange={(e) =>
                        handleFieldChange("reference", e.target.value)
                    }
                />
            </Form.Group>

        </SectionCard>
    );
};

export default ObservationSection;