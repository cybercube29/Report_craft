"use client";

import React, { useEffect, useState } from "react";
import { Card, Form, Row, Col } from "react-bootstrap";
import LoadingButton from "@/components/shared/common/LoadingButton";
import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";

const CreateCustomerForm = ({
    formData = {},
    setFormData,
    isSubmitting,
    onSubmit,
    users = []
}) => {

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const industryOptions = [
        { label: "Technology", value: "Technology" },
        { label: "Finance", value: "Finance" },
        { label: "Healthcare", value: "Healthcare" },
        { label: "Manufacturing", value: "Manufacturing" },
        { label: "Education", value: "Education" },
    ];

    const normalizedUsers = Array.isArray(users)
        ? users
        : Array.isArray(users?.data)
            ? users.data
            : Array.isArray(users?.data?.content)
                ? users.data.content
                : [];

    const userOptions = normalizedUsers.map((user) => ({
        label: `${user.firstName} ${user.lastName}`,
        value: user.userId,
    }));

    /* ================= AUTO ASSIGNEE ================= */

    useEffect(() => {
        if (normalizedUsers.length && !formData.assigneeId) {
            setFormData((prev) => ({
                ...prev,
                assigneeId: normalizedUsers[0].userId,
            }));
        }
    }, [normalizedUsers]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <Card className="shadow-sm border-0">
            <Card.Body>
                <Form onSubmit={handleSubmit}>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Customer Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={formData.customerName || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, customerName: e.target.value })
                                    }
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    value={formData.email || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Phone</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={formData.phone || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, phone: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Website</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={formData.url || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, url: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>Address</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={formData.address || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, address: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>City</Form.Label>
                                <Form.Control
                                    value={formData.city || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, city: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>

                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>State</Form.Label>
                                <Form.Control
                                    value={formData.state || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, state: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>

                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>Zip Code</Form.Label>
                                <Form.Control
                                    value={formData.zipCode || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, zipCode: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Country</Form.Label>
                                <Form.Control
                                    value={formData.country || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, country: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Industry</Form.Label>

                                {isMounted && (
                                    <SpkSelect
                                        option={industryOptions}
                                        value={industryOptions.find(
                                            (x) => x.value === formData.industry
                                        )}
                                        onChange={(v) =>
                                            setFormData({
                                                ...formData,
                                                industry: v?.value || ""
                                            })
                                        }
                                    />
                                )}

                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>Assign To</Form.Label>

                                {isMounted && (
                                    <SpkSelect
                                        option={userOptions}
                                        value={userOptions.find(
                                            (x) => x.value === formData.assigneeId
                                        )}
                                        onChange={(v) =>
                                            setFormData({
                                                ...formData,
                                                assigneeId: v?.value,
                                            })
                                        }
                                    />
                                )}

                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    value={formData.description || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, description: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>Logo URL</Form.Label>
                                <Form.Control
                                    value={formData.logo || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, logo: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <div className="d-flex justify-content-end">
                        <LoadingButton type="submit" isLoading={isSubmitting}>
                            Save Customer
                        </LoadingButton>
                    </div>

                </Form>
            </Card.Body>
        </Card>
    );
};

export default CreateCustomerForm;