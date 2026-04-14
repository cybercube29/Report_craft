"use client";

import { useEffect, useState } from "react";
import { Row, Col, Form, InputGroup } from "react-bootstrap";
import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";
import LoadingButton from "@/components/shared/common/LoadingButton";
import Link from "next/link";
import { ROLES } from "@/access-control/roles";

const CreateUserForm = ({
    initialData,
    onSubmit,
    isSubmitting,
    departmentOptions = [],
    redirect
}) => {

    const [formData, setFormData] = useState(initialData);

    useEffect(() => {
        setFormData(initialData);
    }, [initialData]);

    useEffect(() => {
        if (redirect) {
            document.getElementById("redirect-link")?.click();
        }
    }, [redirect]);

    /* ================= OPTIONS ================= */

    const designationOptions = [
        { value: "Manager", label: "Manager" },
        { value: "Sender", label: "Sender" },
        { value: "Reviewer", label: "Reviewer" },
        { value: "Approver", label: "Approver" },
    ];

    const userProfileOptions = Object.entries(ROLES)
        .filter(([key]) => key !== "SUPER" && key !== "CLIENT_ADMIN" && key !== "CLIENT_CISO")
        .map(([key, value]) => ({
            value: value,
            label: key.replace(/_/g, " ")
        }));

    /* ================= SUBMIT ================= */

    const handleSubmitClick = () => {
        if (!formData.email || !formData.password) {
            alert("Required fields missing ❌");
            return;
        }

        if (!formData.designation) {
            alert("Select designation ❌");
            return;
        }

        if (!formData.userProfile) {
            alert("Select user role ❌");
            return;
        }

        if (!formData.departmentId) {
            alert("Select department ❌");
            return;
        }

        onSubmit(formData);
    };

    /* ================= UI ================= */

    return (
        <>
            {redirect && <Link href="/manage-user" id="redirect-link"></Link>}

            {/* BASIC DETAILS */}
            <Row className="p-3 bg-primary-subtle border rounded mb-3">
                <Col lg={12}>
                    <h6 className="fw-bold">Basic Details</h6>
                </Col>

                {/* EMAIL */}
                <Col lg={4}>
                    <Form.Group>
                        <Form.Label>Email</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-mail-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                type="email"
                                value={formData.email || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, email: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* PHONE */}
                <Col lg={4}>
                    <Form.Group>
                        <Form.Label>Phone</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-phone-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                value={formData.contactNumber || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, contactNumber: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* FIRST NAME */}
                <Col lg={6} className="mt-3">
                    <Form.Group>
                        <Form.Label>First Name</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-user-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                value={formData.firstName || ""}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        firstName: e.target.value
                                    })
                                }
                                placeholder="Enter first name"
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* LAST NAME */}
                <Col lg={6} className="mt-3">
                    <Form.Group>
                        <Form.Label>Last Name</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-user-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                value={formData.lastName || ""}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        lastName: e.target.value
                                    })
                                }
                                placeholder="Enter last name"
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>
            </Row>

            {/* SECURITY */}
            <Row className="p-3 bg-light border rounded mb-3">
                <Col lg={12}>
                    <h6 className="fw-bold">Security Details</h6>
                </Col>
                <Col lg={6}>
                    <Form.Group>
                        <Form.Label>Password</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-lock-line"></i>
                            </InputGroup.Text>
                            <Form.Control
                                type="password"
                                value={formData.password || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, password: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>
            </Row>

            {/* ROLES */}
            <Row className="p-3 bg-primary-subtle border rounded mb-3">
                <Col lg={12}>
                    <h6 className="fw-bold">Roles Details</h6>
                </Col>

                {/* DESIGNATION */}
                <Col lg={4}>
                    <Form.Group>
                        <Form.Label>Designation</Form.Label>
                        <InputGroup className="flex-nowrap">
                            <InputGroup.Text>
                                <i className="ri-briefcase-line"></i>
                            </InputGroup.Text>

                            <SpkSelect
                                option={designationOptions}
                                classNameprefix="Select2"
                                mainClass="w-100"
                                value={designationOptions.find(
                                    (x) => x.value === formData.designation
                                )}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        designation: v?.value || ""
                                    })
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* USER ROLE */}
                <Col lg={4}>
                    <Form.Group>
                        <Form.Label>User Role</Form.Label>
                        <InputGroup className="flex-nowrap">
                            <InputGroup.Text>
                                <i className="ri-shield-user-line"></i>
                            </InputGroup.Text>

                            <SpkSelect
                                option={userProfileOptions}
                                classNameprefix="Select2"
                                mainClass="w-100"
                                value={userProfileOptions.find(
                                    (x) => x.value === formData.userProfile
                                )}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        userProfile: v?.value || ""
                                    })
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                {/* DEPARTMENT */}
                <Col lg={4}>
                    <Form.Group>
                        <Form.Label>Department</Form.Label>
                        <InputGroup className="flex-nowrap">
                            <InputGroup.Text>
                                <i className="ri-building-2-line"></i>
                            </InputGroup.Text>

                            <SpkSelect
                                option={departmentOptions}
                                classNameprefix="Select2"
                                mainClass="w-100"
                                value={departmentOptions.find(
                                    (x) => x.value === formData.departmentId
                                )}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        departmentId: v?.value || ""
                                    })
                                }
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>
            </Row>

            {/* SUBMIT */}
            <div className="d-flex justify-content-end">
                <LoadingButton
                    isLoading={isSubmitting}
                    disabled={isSubmitting}
                    onClick={handleSubmitClick}
                >
                    Create User
                </LoadingButton>
            </div>
        </>
    );
};

export default CreateUserForm;