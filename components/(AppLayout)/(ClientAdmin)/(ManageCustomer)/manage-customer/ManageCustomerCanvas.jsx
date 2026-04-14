"use client";

import React from "react";
import {
    Offcanvas,
    Button,
    Form,
    Row,
    Col,
    InputGroup
} from "react-bootstrap";
import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";
import { UpdateCustomerAPI } from "@/service/api";
import toast from "react-hot-toast";

const ManageCustomerCanvas = ({
    show,
    onHide,
    formData,
    setFormData,
    onSuccess
}) => {

    /* ================= PAYLOAD ================= */

    const buildPayload = () => ({
        name: formData.name?.trim(),
        email: formData.email?.toLowerCase().trim(),
        phone: formData.phone?.replace(/\D/g, "").slice(-10),

        address: formData.address,
        city: formData.city,
        state: formData.state,

        zipCode: formData.zipCode,
        country: formData.country,

        website: formData.website,
        industry: formData.industry,

        description: formData.description || "",
        assigneeId: Number(formData.assigneeId) || 1,

        logo: formData.logo || "",
    });

    /* ================= UPDATE ================= */

    const handleUpdate = async () => {
        try {
            if (!formData?.id) {
                toast.error("Customer ID missing ❌");
                return;
            }

            const payload = buildPayload();

            console.log("🔥 UPDATE PAYLOAD:", payload);

            const res = await UpdateCustomerAPI(formData.id, payload);

            if (res?.data) {
                toast.success("Customer updated successfully 🚀");
                onHide();
                onSuccess?.();
            }

        } catch (err) {
            console.error(err);
            toast.error(
                err?.response?.data?.message || "Update failed ❌"
            );
        }
    };

    return (
        <Offcanvas show={show} onHide={onHide} placement="end" className="w-45">
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>Edit Customer</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>

                <Row className="p-3 bg-light border rounded mb-2">

                    <Col lg={12}>
                        <h6 className="fw-bold">Customer Details</h6>
                    </Col>

                    {/* NAME */}
                    <Col lg={6} className="mb-3">
                        <Form.Group>
                            <Form.Label>Customer Name</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-building-line"></i></InputGroup.Text>
                                <Form.Control
                                    value={formData?.name || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, name: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* EMAIL */}
                    <Col lg={6} className="mb-3">
                        <Form.Group>
                            <Form.Label>Email</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-mail-line"></i></InputGroup.Text>
                                <Form.Control
                                    type="email"
                                    value={formData?.email || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* PHONE */}
                    <Col lg={6} className="mb-3">
                        <Form.Group>
                            <Form.Label>Phone</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-phone-line"></i></InputGroup.Text>
                                <Form.Control
                                    value={formData?.phone || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, phone: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* WEBSITE */}
                    <Col lg={6} className="mb-3">
                        <Form.Group>
                            <Form.Label>Website</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-global-line"></i></InputGroup.Text>
                                <Form.Control
                                    value={formData?.website || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, website: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* ADDRESS */}
                    <Col lg={6} className="mb-3">
                        <Form.Group>
                            <Form.Label>Address</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-map-pin-line"></i></InputGroup.Text>
                                <Form.Control
                                    value={formData?.address || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, address: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* CITY */}
                    <Col lg={6} className="mb-3">
                        <Form.Group>
                            <Form.Label>City</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-building-4-line"></i></InputGroup.Text>
                                <Form.Control
                                    value={formData?.city || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, city: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* STATE */}
                    <Col lg={6} className="mb-3">
                        <Form.Group>
                            <Form.Label>State</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-map-line"></i></InputGroup.Text>
                                <Form.Control
                                    value={formData?.state || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, state: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* ZIP */}
                    <Col lg={6} className="mb-3">
                        <Form.Group>
                            <Form.Label>Zip Code</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-hashtag"></i></InputGroup.Text>
                                <Form.Control
                                    value={formData?.zipCode || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, zipCode: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* COUNTRY */}
                    <Col lg={6} className="mb-3">
                        <Form.Group>
                            <Form.Label>Country</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-earth-line"></i></InputGroup.Text>
                                <Form.Control
                                    value={formData?.country || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, country: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* INDUSTRY */}
                    <Col lg={12} className="mb-3">
                        <Form.Group>
                            <Form.Label>Industry</Form.Label>

                            <div className="d-flex">
                                <div
                                    className="input-group-text"
                                    style={{
                                        borderTopRightRadius: 0,
                                        borderBottomRightRadius: 0
                                    }}
                                >
                                    <i className="ri-briefcase-line"></i>
                                </div>

                                <div style={{ flex: 1 }}>
                                    <SpkSelect
                                        option={[
                                            { value: "Technology", label: "Technology" },
                                            { value: "Finance", label: "Finance" },
                                            { value: "Cybersecurity", label: "Cybersecurity" },
                                        ]}
                                        classNameprefix="Select2"
                                        mainClass="w-100"
                                        value={
                                            formData?.industry
                                                ? { label: formData.industry, value: formData.industry }
                                                : null
                                        }
                                        onChange={(v) =>
                                            setFormData({
                                                ...formData,
                                                industry: v?.value || ""
                                            })
                                        }
                                    />
                                </div>
                            </div>
                        </Form.Group>
                    </Col>

                    {/* DESCRIPTION */}
                    <Col lg={12} className="mb-3">
                        <Form.Group>
                            <Form.Label>Description</Form.Label>

                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="ri-file-text-line"></i>
                                </InputGroup.Text>

                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    value={formData?.description || ""}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            description: e.target.value
                                        })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                    {/* LOGO */}
                    <Col lg={12} className="mb-3">
                        <Form.Group>
                            <Form.Label>Logo URL</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><i className="ri-image-line"></i></InputGroup.Text>
                                <Form.Control
                                    value={formData?.logo || ""}
                                    onChange={(e) =>
                                        setFormData({ ...formData, logo: e.target.value })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>

                </Row>

                <div className="d-flex justify-content-end gap-2 mt-3">
                    <Button variant="secondary" onClick={onHide}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleUpdate}>
                        Update Customer
                    </Button>
                </div>

            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default ManageCustomerCanvas;