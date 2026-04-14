"use client";

import {
    CreateDepartmentAPI
} from "@/service/api";
import { getAllClientDepartments, updateDepartmentById } from "@/shared/redux/clientDepartment/thunk";
import { useState } from "react";
import {
    Button,
    Col,
    Form,
    InputGroup,
    Offcanvas,
    Row,
    Spinner,
} from "react-bootstrap";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const DepartmentCanvas = ({
    type, // "add" | "edit"
    show,
    onHide,
    formData,
    setFormData,
    refreshList, // optional (parent se pass karna)
}) => {
    const isEdit = type === "edit";
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

    // ✅ HANDLE SAVE / UPDATE
    const handleSubmit = async () => {
        try {
            if (!formData.departmentName?.trim()) {
                return toast.error("Department name is required ❌");
            }

            setLoading(true);

            const payload = {
                departmentName: formData.departmentName,
            };

            if (isEdit) {
                const id = formData.id || formData.departmentId;

                await dispatch(
                    updateDepartmentById({ id, payload })
                ).unwrap();

                toast.success("Department updated 🚀");
            } else {
                await CreateDepartmentAPI(payload);
                toast.success("Department created 🚀");
            }

            onHide();

            // ✅ refresh
            dispatch(getAllClientDepartments());

        } catch (err) {
            console.error(err);
            toast.error("Something went wrong ❌");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Offcanvas show={show} onHide={onHide} placement="end">
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>
                    {isEdit ? "Edit Department" : "Add Department"}
                </Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>
                <Row className="p-3 bg-light border rounded mb-2">
                    <Col lg={12}>
                        <h6 className="fw-bold">Department Details</h6>
                    </Col>

                    {/* Department Name */}
                    <Col lg={12} className="mb-3">
                        <Form.Group>
                            <Form.Label>Department Name</Form.Label>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="ri-building-line"></i>
                                </InputGroup.Text>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter department name"
                                    value={formData.departmentName || ""}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            departmentName: e.target.value,
                                        })
                                    }
                                />
                            </InputGroup>
                        </Form.Group>
                    </Col>


                </Row>

                {/* ACTION BUTTONS */}
                <div className="d-flex justify-content-end gap-2 mt-3">
                    <Button variant="secondary" onClick={onHide} disabled={loading}>
                        Cancel
                    </Button>

                    <Button variant="primary" onClick={handleSubmit} disabled={loading}>
                        {loading ? (
                            <Spinner size="sm" />
                        ) : isEdit ? (
                            "Update"
                        ) : (
                            "Save"
                        )}
                    </Button>
                </div>
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default DepartmentCanvas;