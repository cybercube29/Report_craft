import Link from "next/link";
import { Button, Col, Container, Row } from "react-bootstrap";

export default function AccessDenied() {
    return (
        <Container
            fluid
            className="d-flex align-items-center justify-content-center vh-100 bg-light"
        >
            <Row className="text-center">
                <Col>
                    <h1 className="display-1 fw-bold">401</h1>
                    <h2 className="mb-3">Access Denied</h2>
                    <p className="text-muted mb-4">
                        Sorry, you don’t have permission to access this page.
                    </p>
                    <Link href="/" passHref>
                        <Button variant="primary">Go Back Home</Button>
                    </Link>
                </Col>
            </Row>
        </Container>
    );
}
