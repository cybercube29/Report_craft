"use client";

import { Card, Row, Col, Form, Button } from "react-bootstrap";
import { InfoCircle } from "react-bootstrap-icons";

const QuestionnaireSection = ({
    questions = [],
    selected,
    setSelected,
    setShowCoverageInfo,
    onNext,
    isLastSection = false,
    handleSubmit,
}) => {
    const handleSelect = (qid, option) => {
        setSelected((prev) => ({
            ...prev,
            [qid]: option,
        }));
    };

    return (
        <Card.Body className="m-0 p-3">
            {questions.map((q) => (
                <Row key={q.id} className="mb-4 border-bottom pb-3">
                    <Col md={8}>
                        <h6 className="fw-bold text-primary">
                            {q.id}: {q.question}
                        </h6>
                        <ul className="mt-2">
                            {q.steps.map((s, i) => (
                                <li key={i}>{s}</li>
                            ))}
                        </ul>
                    </Col>

                    <Col md={4}>
                        <div className="d-flex align-items-center mb-2">
                            <h6 className="fw-bold mb-0 me-2 text-primary">Coverage</h6>
                            <InfoCircle
                                role="button"
                                className="text-muted"
                                size={18}
                                onClick={() => setShowCoverageInfo(true)}
                            />
                        </div>

                        {q.coverageOptions.map((opt, i) => {
                            const isSelected = selected[q.id] === opt;
                            return (
                                <div
                                    key={i}
                                    className={`p-2 mb-2 border rounded cursor-pointer ${isSelected
                                        ? "bg-light text-primary fw-bold"
                                        : "text-dark"
                                        }`}
                                    onClick={() => handleSelect(q.id, opt)}
                                    style={{ userSelect: "none" }}
                                >
                                    <Form.Check
                                        type="checkbox"
                                        checked={isSelected}
                                        onChange={() => handleSelect(q.id, opt)}
                                        label={opt}
                                        id={`${q.id}-opt-${i}`}
                                    />
                                </div>
                            );
                        })}
                    </Col>
                </Row>
            ))}

            <div className="d-flex justify-content-end gap-2 mt-3">
                {!isLastSection ? (
                    <Button variant="primary" onClick={onNext}>
                        Next
                    </Button>
                ) : (
                    <>
                        <Button variant="info" type="reset" onClick={() => setSelected({})}>
                            Reset
                        </Button>
                        <Button
                            variant="primary"
                            type="submit"
                            onClick={() => handleSubmit(() => onNext())}
                        >
                            Submit
                        </Button>
                    </>
                )}
            </div>
        </Card.Body>
    );
};

export default QuestionnaireSection;
