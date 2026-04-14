"use client";

import { useEffect, useState } from "react";
import { Row, Col, Form, InputGroup } from "react-bootstrap";
import LoadingButton from "@/components/shared/common/LoadingButton";

const CreateClientForm = ({ initialData, onSubmit, isSubmitting }) => {
    const [formData, setFormData] = useState(initialData || {});

    useEffect(() => {
        setFormData(initialData || {});
    }, [initialData]);

    // ✅ reusable handler
    const handleChange = (key, value) => {
        setFormData((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    return (
        <>
            {/* ===== COMPANY DETAILS ===== */}
            <Row className="p-2 bg-primary-subtle border">
                <Col lg={12}>
                    <h6 className="fw-bold mb-3">Company Details</h6>
                </Col>

                {/* Company Name */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Company Name</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-building-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Enter company name"
                                value={formData.companyName || ""}
                                onChange={(e) =>
                                    handleChange("companyName", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* Website */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Website</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-global-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="https://example.com"
                                value={formData.url || ""}
                                onChange={(e) => handleChange("url", e.target.value)}
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* Company Size */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Company Size</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-group-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="SMALL / MEDIUM / LARGE"
                                value={formData.companySize || ""}
                                onChange={(e) =>
                                    handleChange("companySize", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>
            </Row>

            {/* ===== ADMIN DETAILS ===== */}
            <Row className="p-2 mt-3 bg-light border">
                <Col lg={12}>
                    <h6 className="fw-bold mb-3">Admin Details</h6>
                </Col>

                {/* First Name */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>First Name</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-user-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="First name"
                                value={formData.adminFirstName || ""}
                                onChange={(e) =>
                                    handleChange("adminFirstName", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* Last Name */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Last Name</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-user-3-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Last name"
                                value={formData.adminLastName || ""}
                                onChange={(e) =>
                                    handleChange("adminLastName", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* Designation */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Designation</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-briefcase-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Designation"
                                value={formData.designation || ""}
                                onChange={(e) =>
                                    handleChange("designation", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* Email */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-mail-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Enter email"
                                value={formData.loginemail || ""}
                                onChange={(e) =>
                                    handleChange("loginemail", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* Password */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-lock-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                type="password"
                                placeholder="Enter password"
                                value={formData.password || ""}
                                onChange={(e) =>
                                    handleChange("password", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* Contact */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Contact Number</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-phone-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Enter number"
                                value={formData.contactNumber || ""}
                                onChange={(e) =>
                                    handleChange("contactNumber", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>
            </Row>

            {/* ===== ADDRESS ===== */}
            <Row className="p-2 mt-3 bg-primary-subtle border">
                <Col lg={12}>
                    <h6 className="fw-bold mb-3">Address Details</h6>
                </Col>

                {/* Address */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Address</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-home-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Enter address"
                                value={formData.address || ""}
                                onChange={(e) =>
                                    handleChange("address", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* City */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>City</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-building-4-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Enter city"
                                value={formData.city || ""}
                                onChange={(e) =>
                                    handleChange("city", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* State */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>State</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-map-pin-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Enter state"
                                value={formData.state || ""}
                                onChange={(e) =>
                                    handleChange("state", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* Country */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Country</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-earth-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Enter country"
                                value={formData.country || ""}
                                onChange={(e) =>
                                    handleChange("country", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* Zip Code */}
                <Col lg={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Zip Code</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-mail-open-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Enter zip code"
                                value={formData.zipCode || ""}
                                onChange={(e) =>
                                    handleChange("zipCode", e.target.value)
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>
            </Row>

            {/* ===== SUBMIT ===== */}
            <Row className="mt-3">
                <Col lg={12} className="d-flex justify-content-end">
                    <LoadingButton
                        isLoading={isSubmitting}
                        onClick={() => onSubmit(formData)}
                    >
                        Create Client
                    </LoadingButton>
                </Col>
            </Row>
        </>
    );
};

export default CreateClientForm;