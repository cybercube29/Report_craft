import SpkBadge from '@/shared/@spk-reusable-components/reusable-uielements/spk-badge'
import { paddingColumns } from '@/utils/cssmodifiler'
import Link from 'next/link'
import { Card, Col } from 'react-bootstrap'

export default function ClientCardItems({ data }) {

    const badgeColors = ["primary", "success", "info", "warning", "danger", "secondary"];

    return (
        <>
            {data.map((client) => (
                <Col lg={4} key={client.id} className={`${paddingColumns}`}>
                    <Card className="custom-card featured-jobs shadow-none border">
                        <Card.Body>
                            <div className="d-flex mb-3 flex-wrap gap-2 align-items-center">
                                <span className="avatar avatar-lg border p-1">
                                    <img src={client.imgSrc} alt={client.companyName} />
                                </span>
                                <div>
                                    <h5 className="fw-medium mb-0 d-flex align-items-center">
                                        <Link scroll={false} href="#">
                                            {client.companyName}
                                        </Link>
                                    </h5>
                                    <div className="text-muted">{client.contactPerson}</div>
                                    <div className="text-muted small">{client.email}</div>
                                </div>
                            </div>

                            <div className="popular-tags mb-3 d-flex gap-2 flex-wrap">
                                {client.compliances.map((c, idx) => {
                                    const color = badgeColors[idx % badgeColors.length];
                                    return (
                                        <SpkBadge
                                            key={idx}
                                            variant=""
                                            Pill={true}
                                            Customclass={`rounded-pill fs-11 border border-${color} border-opacity-10 text-${color}`}
                                        >
                                            <i className="ri-shield-check-line me-1"></i> {c}
                                        </SpkBadge>
                                    );
                                })}
                            </div>

                            <div className="d-flex justify-content-between align-items-center">
                                <h6 className="fw-medium mb-0">
                                    <i className="ri-map-pin-line me-1"></i> {client.location}
                                </h6>
                                <Link
                                    scroll={false}
                                    href="#"
                                    className="btn btn-primary btn-sm d-inline-flex"
                                >
                                    View <i className="fe fe-arrow-right transform-arrow ms-2 lh-base"></i>
                                </Link>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </>
    )
}
