import { Card, Row, Col, Form, Button } from "react-bootstrap";
import { InfoCircle } from "react-bootstrap-icons";


const AssessmentQuestionCard = ({
    q,
    levels,
    selectedLevel,
    assessment,
    onLevelChange,
    onAssessmentChange,
    onInfoClick,
}) => {
    return (
        <div key={q.id} className="border-bottom py-3">
            <Row className="align-items-start mb-3">
                <Col md={12}>
                    <h5 className="fw-bold mb-1 text-primary">
                        {q.id}. {q.question}
                    </h5>
                </Col>
            </Row>

            <Row className="mt-2">
                {/* Left column */}
                <Col md={4}>
                    <p>
                        <b>Risk:</b> {q.risk}
                    </p>
                    <p>
                        <b>Measure:</b> {q.measure}
                    </p>
                    <p>
                        <b>Knowledge:</b> {q.knowledge}
                    </p>
                </Col>

                {/* Middle column */}
                <Col md={5}>
                    <div className="p-2 border rounded ">
                        <div className="mb-1 bg-primary bg-opacity-10 shadow-sm p-2 rounded">
                            {/* Row 1 */}
                            <div className="row">
                                <div className="col">
                                    <b>Time:</b>{" "}
                                    <span className="text-success fw-bold">{q.time}</span>
                                </div>
                                <div className="col">
                                    <b>Resources:</b>{" "}
                                    <span className="text-info fw-bold">{q.resources}</span>
                                </div>
                                <div className="col">
                                    <b>Usefulness:</b>{" "}
                                    <span className="text-warning fw-bold">{q.usefulness}</span>
                                </div>
                            </div>

                            {/* Row 2 */}
                            <div className="row mt-2">
                                <div className="col">
                                    <b>Depends On:</b>{" "}
                                    <span className="text-danger fw-bold">
                                        {q.dependsOn || "—"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mb-0 bg-primary bg-opacity-10 shadow-sm p-2 rounded">
                            <div className="row">
                                <div className="col">
                                    <b>SAMM:</b>{" "}
                                    <span className="text-primary fw-bold">
                                        {q.samm || "—"}
                                    </span>
                                </div>
                                <div className="col">
                                    <b>ISO 27001:2022:</b>{" "}
                                    <span className="text-secondary fw-bold">{q.iso}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Col>

                {/* Right column */}
                <Col md={3}>
                    <Form.Group controlId={`level-${q.id}`}>
                        <div className="d-flex align-items-center justify-content-between">
                            <Form.Label className="fw-bold mb-1">
                                Maturity Level
                                <InfoCircle
                                    role="button"
                                    size={12}
                                    className="text-muted ms-2"
                                    onClick={onInfoClick}
                                />
                            </Form.Label>
                        </div>
                        <Form.Select
                            className="border-primary text-primary fw-bold"
                            value={selectedLevel[q.id] || ""}
                            onChange={(e) => onLevelChange(q.id, e.target.value)}
                        >
                            <option value="">-- Select Level --</option>
                            {Object.entries(levels).map(([key, { title }]) => (
                                <option key={key} value={key}>
                                    {title}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>

                    <Form.Control
                        as="textarea"
                        rows={2}
                        className="mt-2"
                        placeholder="Enter assessment/test notes..."
                        value={assessment[q.id] || ""}
                        onChange={(e) => onAssessmentChange(q.id, e.target.value)}
                    />
                </Col>
            </Row>
        </div>
    );
};

export default AssessmentQuestionCard;
