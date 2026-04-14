"use client";

import { useMemo, useState } from "react";
import { Container, Row, Col, Card, Button, Offcanvas } from "react-bootstrap";

const ReportPageWrapper = ({
    header,
    sidebar,
    children,

    stickyHeader = true,
    sidebarWidthMd = 3, // bootstrap col size md
    contentWidthMd = 9,

    sidebarTitle = "Contents",
}) => {
    const [showSidebar, setShowSidebar] = useState(false);

    const headerStyle = useMemo(
        () =>
            stickyHeader
                ? {
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                    backdropFilter: "blur(8px)",
                }
                : undefined,
        [stickyHeader]
    );

    return (
        <div className="min-vh-100 bg-white d-flex flex-column">
            <Card className="border-0 rounded-0 shadow-sm" style={headerStyle}>
                <Card.Header className="border-bottom bg-white px-2">
                    <div className="d-flex align-items-center justify-content-between">
                        {/* mobile toc button */}
                        <div className="d-md-none">
                            <Button variant="outline-primary" size="sm" onClick={() => setShowSidebar(true)}>
                                ☰ {sidebarTitle}
                            </Button>
                        </div>

                        <div className="flex-grow-1 text-center">{header}</div>

                        {/* right spacer to keep header centered */}
                        <div className="d-md-none" style={{ width: 90 }} />
                    </div>
                </Card.Header>
            </Card>

            <div className="flex-grow-1" style={{ overflow: "hidden" }}>
                <Container fluid className="h-100 p-0">
                    <Row className="g-0 h-100">

                        {/* ✅ SIDEBAR only if exists */}
                        {sidebar && (
                            <Col
                                md={sidebarWidthMd}
                                className="border-end d-none d-md-block bg-white h-100"
                            >
                                <div className="h-100 p-3" style={{ overflowY: "auto" }}>
                                    {sidebar}
                                </div>
                            </Col>
                        )}

                        {/* ✅ CONTENT FULL WIDTH if no sidebar */}
                        <Col
                            md={sidebar ? contentWidthMd : 12}
                            className="bg-white h-100"
                        >
                            <div className="h-100" style={{ overflowY: "auto" }}>
                                {children}
                            </div>
                        </Col>

                    </Row>
                </Container>
            </div>

            {/* SIDEBAR (mobile offcanvas) */}
            <Offcanvas show={showSidebar} onHide={() => setShowSidebar(false)} placement="start">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>{sidebarTitle}</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body style={{ overflowY: "auto" }}>{sidebar}</Offcanvas.Body>
            </Offcanvas>
        </div>
    );
};

export default ReportPageWrapper;