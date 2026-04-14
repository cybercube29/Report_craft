"use client";
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import { paddingColumns } from "@/utils/cssmodifiler";
import Image from "next/image";
import { Badge, Button, Col, Row } from "react-bootstrap";

const ticket = {
    id: 4,
    status: "open",
    priority: "moderate",
    subject: "Test Task",
    description: "New Test Support Ticket",
    type: "Suggestion",
    user: {
        name: "Ashutosh Sharma",
        email: "ashutosh.sharma@cybercube.co",
        phone: "9891675123",
        avatar:
            "https://avatars.dicebear.com/api/initials/AS.svg", 
    },
    createdAt: "11/07/2025, 11:50:24",
};

export default function SupportDetailComponent() {
    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Support List View"
                activepage="Support List View"
            />

            <Row className={paddingColumns}>
                <Col xs={12} lg={8}>
                    <div className="ticket-card">
                        <div className="ticket-header">
                            <div className="ticket-meta-left">
                                <h5 className="ticket-title">Ticket #{ticket.id}</h5>
                                <div className="badges">
                                    <Badge bg={ticket.status === "open" ? "primary" : "secondary"}>
                                        {ticket.status}
                                    </Badge>
                                    <Badge bg="warning" text="dark" className="priority-badge">
                                        Priority: {ticket.priority}
                                    </Badge>
                                </div>
                            </div>

                            <div className="ticket-meta-right">{ticket.createdAt}</div>
                        </div>

                        <hr />

                        {/* Body sections */}
                        <div className="field">
                            <div className="label">Subject:</div>
                            <div className="value">{ticket.subject}</div>
                        </div>

                        <div className="field">
                            <div className="label">Type:</div>
                            <div className="value">{ticket.type}</div>
                        </div>

                        <div className="field">
                            <div className="label">Description:</div>
                            <div className="value">{ticket.description}</div>
                        </div>

                        <div className="field user-field">
                            <div className="label">User:</div>
                            <div className="user-row">
                                <div className="avatar-wrap">
                                    <Image
                                        src={ticket.user.avatar}
                                        alt={ticket.user.name}
                                        width={40}
                                        height={40}
                                        className="avatar"
                                    />
                                </div>
                                <div className="user-info">
                                    <div className="user-name">{ticket.user.name}</div>
                                    <div className="user-contact">
                                        {ticket.user.email} || {ticket.user.phone}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="actions">
                            <Button variant="outline-danger" size="sm">
                                Close Ticket
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>

            <style jsx>{`
        .ticket-card {
          background: #fff;
          border-radius: 8px;
          padding: 22px;
          box-shadow: 0 6px 18px rgba(19, 24, 42, 0.06);
        }

        .ticket-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }

        .ticket-meta-left {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .ticket-title {
          margin: 0;
          font-weight: 600;
        }

        .badges :global(.badge) {
          margin-right: 8px;
          text-transform: capitalize;
          padding: 8px 12px;
          border-radius: 20px;
          font-size: 11px;
        }

        .priority-badge {
          background: #ffb3a7; /* soft coral like screenshot */
          color: #7a2b1a;
        }

        .ticket-meta-right {
          font-size: 11px;
          color: #6b6f76;
        }

        .field {
          display: flex;
          gap: 12px;
          padding: 12px 0;
          align-items: flex-start;
        }

        .label {
          min-width: 100px;
          color: #8b8f96;
          font-size: 11px;
        }

        .value {
          flex: 1;
          color: #2f3542;
          font-size: 11px;
        }

        .user-field .user-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .avatar-wrap {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          background: #f0f2f5;
        }

        :global(.avatar) {
          object-fit: cover;
        }

        .user-info .user-name {
          font-weight: 600;
          font-size: 11px;
        }

        .user-info .user-contact {
          font-size: 10px;
          color: #6b6f76;
        }

        .actions {
          padding-top: 16px;
        }

        @media (max-width: 576px) {
          .ticket-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .label {
            min-width: 90px;
          }
        }
      `}</style>
        </>
    );
}
