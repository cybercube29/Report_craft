"use client";

import React from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";

export default function ComingSoonCard() {
    return (
        <div
            className="d-flex align-items-center justify-content-center"
            style={{
                minHeight: "100vh",
                width: "100%",
            }}
        >
            <Container fluid className="h-100">
                <Row className="justify-content-center align-items-center h-100">
                    <Col md={6} lg={5}>
                        <Card className="shadow-lg border-0 text-center p-4 rounded-4">

                            <Card.Body>
                                <h1 className="fw-bold mb-3">🚀 Coming Soon</h1>

                                <Card.Text className="text-muted mb-4">
                                    We're building something awesome. Stay tuned and get notified!
                                </Card.Text>

                                {/* Countdown UI */}
                                <div className="d-flex justify-content-center gap-3 mb-4">
                                    <div className="bg-light p-3 rounded">
                                        <h5 className="mb-0 fw-bold">10</h5>
                                        <small>Days</small>
                                    </div>
                                    <div className="bg-light p-3 rounded">
                                        <h5 className="mb-0 fw-bold">12</h5>
                                        <small>Hours</small>
                                    </div>
                                    <div className="bg-light p-3 rounded">
                                        <h5 className="mb-0 fw-bold">45</h5>
                                        <small>Minutes</small>
                                    </div>
                                </div>

                                <small className="text-muted">
                                    We respect your privacy. No spam 🙂
                                </small>
                            </Card.Body>

                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}