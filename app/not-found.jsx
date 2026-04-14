"use client";
import { Container, Row, Col, Button } from "react-bootstrap";
import Link from "next/link";

export default function NotFound() {
    return (
        <Container
            fluid
            className="d-flex align-items-center justify-content-center vh-100 bg-light"
        >
            <Row className="text-center">
                <Col>
                    <h1 className="display-1 fw-bold">404</h1>
                    <h2 className="mb-3">Page Not Found</h2>
                    <p className="text-muted mb-4">
                        Oops! The page you are looking for does not exist or has been moved.
                    </p>
                    <Link href="/">
                        <Button variant="primary">Go Back Home</Button>
                    </Link>
                </Col>
            </Row>
        </Container>
    );
}
