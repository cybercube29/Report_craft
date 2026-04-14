"use client";

import { useEffect, useState } from "react";
import { Offcanvas, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { getClientById, updateClientById } from "@/shared/redux/clientDetails/thunk";
import { getClientsOverview } from "@/shared/redux/clientOverviewDetails/thunk";
import toast from "react-hot-toast";

const ClientViewCanvas = ({ show, onClose, client }) => {
    const dispatch = useDispatch();

    const { data, isLoading } = useSelector(
        (state) => state.ClientDetails
    );

    const [formData, setFormData] = useState({
        companyName: "",
        companyUrl: "",
        companySize: "",
        status: "",
        contactNumber: "",
        email: "",
        address: "",
        city: "",
        state: "",
        country: "",
        zipCode: "",
    });

    // ✅ GET DATA
    useEffect(() => {
        if (client?.clientId && show) {
            dispatch(getClientById(client.clientId));
        }
    }, [client, show, dispatch]);

    // ✅ SET FORM DATA
    useEffect(() => {
        if (data) {
            setFormData({
                ...data,
                companySize: data.companySize?.includes("SMALL")
                    ? "SMALL"
                    : data.companySize,
            });
        }
    }, [data]);

    // ✅ SAVE
    const handleSave = async () => {
        try {
            const payload = {
                ...formData,
                companySize: formData.companySize?.toUpperCase(),
                status: formData.status?.toLowerCase(),
            };

            if (JSON.stringify(payload) === JSON.stringify(data)) {
                toast("No changes made");
                return;
            }

            await dispatch(
                updateClientById({
                    clientId: data.id,
                    payload,
                })
            ).unwrap();

            toast.success("Client updated successfully 🚀");

            dispatch(getClientsOverview());

            onClose();
        } catch (err) {
            console.error(err);
            toast.error("Update failed ❌");
        }
    };

    return (
        <Offcanvas show={show} onHide={onClose} placement="end" className="w-45">
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>Client Details</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>

                {/* ================= BASIC DETAILS ================= */}
                <Row className="p-3">
                    <Col lg={12}>
                        <h6 className="fw-bold">Basic Details</h6>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>Company Name</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-building-line"></i></InputGroup.Text>
                            <Form.Control
                                value={formData.companyName || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, companyName: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>Website URL</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-global-line"></i></InputGroup.Text>
                            <Form.Control
                                value={formData.companyUrl || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, companyUrl: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>Company Size</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-group-line"></i></InputGroup.Text>
                            <Form.Select
                                value={formData.companySize || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, companySize: e.target.value })
                                }
                            >
                                <option value="">Select Size</option>
                                <option value="SMALL">Small</option>
                                <option value="MEDIUM">Medium</option>
                                <option value="LARGE">Large</option>
                            </Form.Select>
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>Status</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-checkbox-circle-line"></i></InputGroup.Text>
                            <Form.Select
                                value={formData.status || ""}
                                className={`fw-bold ${formData.status === "active"
                                    ? "bg-success-subtle text-success"
                                    : "bg-danger-subtle text-danger"
                                    }`}
                                onChange={(e) =>
                                    setFormData({ ...formData, status: e.target.value })
                                }
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </Form.Select>
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>Contact Number</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-phone-line"></i></InputGroup.Text>
                            <Form.Control
                                value={formData.contactNumber || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, contactNumber: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>Email</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-mail-line"></i></InputGroup.Text>
                            <Form.Control value={formData.email || ""} readOnly />
                        </InputGroup>
                    </Col>
                </Row>

                {/* ================= ADDRESS ================= */}
                <Row className="p-3">
                    <Col lg={12}>
                        <h6 className="fw-bold">Address Details</h6>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>Address</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-home-line"></i></InputGroup.Text>
                            <Form.Control
                                value={formData.address || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, address: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>City</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-building-4-line"></i></InputGroup.Text>
                            <Form.Control
                                value={formData.city || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, city: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>State</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-map-pin-line"></i></InputGroup.Text>
                            <Form.Control
                                value={formData.state || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, state: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>Country</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-earth-line"></i></InputGroup.Text>
                            <Form.Control
                                value={formData.country || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, country: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Col>

                    <Col lg={6} className="mt-2">
                        <Form.Label>Zip Code</Form.Label>
                        <InputGroup>
                            <InputGroup.Text><i className="ri-mail-open-line"></i></InputGroup.Text>
                            <Form.Control
                                value={formData.zipCode || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, zipCode: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Col>
                </Row>

                {/* SAVE */}
                <div className="d-flex justify-content-end mt-3">
                    <Button onClick={handleSave} disabled={isLoading}>
                        {isLoading ? "Saving..." : "Save Changes"}
                    </Button>
                </div>

            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default ClientViewCanvas;