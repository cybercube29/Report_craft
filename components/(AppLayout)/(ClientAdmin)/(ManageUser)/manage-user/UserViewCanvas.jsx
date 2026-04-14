"use client";

import { useEffect, useState } from "react";
import {
    Offcanvas,
    Row,
    Col,
    Form,
    Button,
    InputGroup
} from "react-bootstrap";
import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";
import { UpdateUserAPI } from "@/service/api";
import toast from "react-hot-toast";

const UserViewCanvas = ({ show, onClose, user, onRefresh }) => {

    const [formData, setFormData] = useState({});

    /* ================= INITIAL DATA ================= */

    useEffect(() => {
        if (user) {
            setFormData({
                ...user,
                id: user.id || user.userId, // 🔥 ADD THIS LINE
                roles: user.roles || [],
                profileStatus: user.profileStatus || "active",
                designation: user.designation || ""
            });
        }
    }, [user]);

    if (!user) return null;

    /* ================= OPTIONS ================= */

    const roleOptions = [
        { value: "CLIENT_ADMIN", label: "Client Admin/Manager" },
        { value: "SENDER", label: "Sender" },
        { value: "REVIEWER", label: "Reviewer" },
        { value: "APPROVER", label: "Approver" },
    ];

    /* ================= SAVE ================= */

    const handleSave = async () => {
        try {
            const userId = formData.id || formData.userId;

            if (!userId) {
                toast.error("User ID missing ❌");
                return;
            }

            const payload = {
                firstName: formData.firstName?.trim(),
                lastName: formData.lastName?.trim(),
                email: formData.email?.toLowerCase().trim(),
                contactNumber: formData.contactNumber,
                designation: formData.designation?.trim(),

                // 🔥 IMPORTANT FIX
                userProfiles: formData.roles || [],

                profileStatus: formData.profileStatus || "active",
            };

            console.log("🔥 UPDATE ID:", userId);
            console.log("🔥 CLEAN PAYLOAD:", payload);

            const res = await UpdateUserAPI(userId, payload);

            if (res?.data?.success) {
                toast.success("User updated successfully 🚀");

                onRefresh?.(); // ✅ refresh list
                onClose();     // ✅ close canvas
            }

        } catch (err) {
            console.error(err);
            console.log("🔥 ERROR:", err?.response?.data);

            toast.error(
                err?.response?.data?.message || "Update failed ❌"
            );
        }
    };

    const reports = formData.activeReports || {};

    /* ================= UI ================= */

    return (
        <Offcanvas show={show} onHide={onClose} placement="end" className="w-45">
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>User Details</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>

                {/* ================= BASIC DETAILS ================= */}
                <Row className="p-1">

                    <Col lg={12}>
                        <h6 className="fw-bold">Basic Details</h6>
                    </Col>

                    {/* FIRST NAME */}
                    <Col lg={6}>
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
                    <Col lg={6}>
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

                    {/* EMAIL */}
                    <Col lg={6}>
                        <Form.Group>
                            <Form.Label>Email</Form.Label>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="ri-mail-line"></i>
                                </InputGroup.Text>
                                <Form.Control
                                    value={formData.email || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* CONTACT */}
                    <Col lg={6}>
                        <Form.Group>
                            <Form.Label>Contact</Form.Label>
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

                </Row>

                {/* DESIGNATION */}
                <Row className="p-1">
                    <Col lg={6}>
                        <Form.Group>
                            <Form.Label>Designation</Form.Label>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="ri-briefcase-line"></i>
                                </InputGroup.Text>
                                <Form.Control
                                    value={formData.designation || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, designation: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>
                </Row>

                {/* ================= ROLE & STATUS ================= */}
                <Row className="mt-5">

                    <Col lg={12}>
                        <h6 className="fw-bold ">Roles & Access</h6>
                    </Col>

                    {/* ROLE */}
                    <Col lg={7}>
                        <Form.Group>
                            <Form.Label>Role</Form.Label>
                            <InputGroup className="flex-nowrap">
                                <InputGroup.Text>
                                    <i className="ri-shield-user-line"></i>
                                </InputGroup.Text>

                                <SpkSelect
                                    option={roleOptions}
                                    classNameprefix="Select2"
                                    mainClass="w-100"
                                    value={roleOptions.find(
                                        (x) => x.value === formData.roles?.[0]
                                    )}
                                    onChange={(v) =>
                                        setFormData({
                                            ...formData,
                                            roles: v?.value ? [v.value] : []
                                        })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* STATUS */}
                    <Col lg={5}>
                        <Form.Group>
                            <Form.Label>Status</Form.Label>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="ri-checkbox-circle-line"></i>
                                </InputGroup.Text>
                                <Form.Select
                                    value={formData.profileStatus || ""}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            profileStatus: e.target.value
                                        })
                                    }
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </Form.Select>
                            </InputGroup>
                        </Form.Group>
                    </Col>

                </Row>

                {/* SAVE */}
                <div className="d-flex justify-content-end mt-5">
                    <Button variant="primary" onClick={handleSave}>
                        Save Changes
                    </Button>
                </div>

            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default UserViewCanvas;