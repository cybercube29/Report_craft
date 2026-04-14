"use client";

import { useEffect, useState } from "react";
import { Row, Col, Form, InputGroup } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";
import LoadingButton from "@/components/shared/common/LoadingButton";
import { getAllCustomers } from "@/shared/redux/allClientCustomerList/thunk";
import { getAllTemplates } from "@/shared/redux/allTemplateList/thunk";
import { getAllUsersByClient } from "@/shared/redux/allUsersByClient/thunk";
import { useUserInfo } from "@/shared/hooks/userInfo/useUserInfo";

const CreateProjectForm = ({ initialData, onSubmit, isSubmitting }) => {
    const { clientId, isLoading: userLoading } = useUserInfo();

    const [formData, setFormData] = useState(initialData);
    const [isMounted, setIsMounted] = useState(false);

    const dispatch = useDispatch();

    // 🔥 USERS
    const { data: usersByClient = {}, isLoading: usersLoading } = useSelector(
        (state) => state.UsersByClient || {}
    );

    const userList = usersByClient?.content || [];

    useEffect(() => {
        if (clientId) {
            dispatch(getAllUsersByClient(clientId));
        }
    }, [dispatch, clientId]);

    // 🔥 ROLE IDS
    const { creatorId, reviewerId, approverId, publisherId } = formData;

    // 🔥 REMOVE ADMIN USERS
    const filteredUsers = userList.filter(
        (u) => !u.roles?.includes("CLIENT_ADMIN") && !u.roles?.includes("SUPER")
    );

    // 🔥 COMMON MAPPER
    const mapOptions = (list) =>
        list.map((u) => ({
            value: u.userId,
            label: `${u.firstName || ""} ${u.lastName || ""}`,
        }));

    // 🔥 ROLE-WISE FILTERING
    const creatorOptions = mapOptions(
        filteredUsers.filter(
            (u) =>
                u.userId !== reviewerId &&
                u.userId !== approverId &&
                u.userId !== publisherId
        )
    );

    const reviewerOptions = mapOptions(
        filteredUsers.filter(
            (u) =>
                u.userId !== creatorId &&
                u.userId !== approverId &&
                u.userId !== publisherId
        )
    );

    const approverOptions = mapOptions(
        filteredUsers.filter(
            (u) =>
                u.userId !== creatorId &&
                u.userId !== reviewerId &&
                u.userId !== publisherId
        )
    );

    const publisherOptions = mapOptions(
        filteredUsers.filter(
            (u) =>
                u.userId !== creatorId &&
                u.userId !== reviewerId &&
                u.userId !== approverId
        )
    );

    // 🔥 CLIENT MOUNT FIX
    useEffect(() => {
        setIsMounted(true);
    }, []);

    // 🔥 CUSTOMERS
    const { data: customers = [] } = useSelector(
        (state) => state.AllClientCustomers || {}
    );

    useEffect(() => {
        dispatch(getAllCustomers());
    }, [dispatch]);

    const customerOptions = customers.map((c) => ({
        value: c.id,
        label: c.name,
    }));

    // 🔥 TEMPLATES
    const { data: templates, isLoading } = useSelector(
        (state) => state.AllTemplates || {}
    );

    useEffect(() => {
        dispatch(getAllTemplates());
    }, [dispatch]);

    const templateOptions = (templates || []).map((t) => ({
        value: t.id,
        label: t.templateName || t.name || `Template ${t.id}`,
    }));

    // 🔥 SAFETY RESET (optional but strong)
    useEffect(() => {
        if (creatorId === reviewerId) {
            setFormData((prev) => ({ ...prev, reviewerId: null }));
        }
    }, [creatorId]);

    useEffect(() => {
        if (creatorId === approverId) {
            setFormData((prev) => ({ ...prev, approverId: null }));
        }
    }, [creatorId]);

    useEffect(() => {
        if (creatorId === publisherId) {
            setFormData((prev) => ({ ...prev, publisherId: null }));
        }
    }, [creatorId]);

    return (
        <>
            <Row className="p-3">
                <Col lg={12}>
                    <h6 className="fw-bold mb-3">Project Details</h6>
                </Col>

                {/* CUSTOMER */}
                <Col lg={6}>
                    <Form.Label>Customer</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-user-line"></i>
                        </InputGroup.Text>
                        <div style={{ flex: 1 }}>
                            {isMounted ? (
                                <SpkSelect
                                    option={customerOptions}
                                    classNameprefix="Select2"
                                    mainClass="w-100"
                                    value={customerOptions.find(
                                        (x) => x.value === formData.customerId
                                    )}
                                    onChange={(v) =>
                                        setFormData({
                                            ...formData,
                                            customerId: v?.value || null,
                                        })
                                    }
                                />
                            ) : (
                                <div className="form-control">Loading...</div>
                            )}
                        </div>
                    </InputGroup>
                </Col>

                {/* PROJECT NAME */}
                <Col lg={6}>
                    <Form.Label>Project Name</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-folder-line"></i>
                        </InputGroup.Text>
                        <Form.Control
                            value={formData.projectName}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    projectName: e.target.value,
                                })
                            }
                        />
                    </InputGroup>
                </Col>

                {/* Project Code */}
                <Col lg={6} className="mt-3">
                    <Form.Label>Project Code</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-barcode-line"></i>
                        </InputGroup.Text>
                        <Form.Control
                            value={formData.projectCode}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    projectCode: e.target.value,
                                })
                            }
                        />
                    </InputGroup>
                </Col>

                {/* Description */}
                <Col lg={6} className="mt-3">
                    <Form.Label>Description</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-file-text-line"></i>
                        </InputGroup.Text>
                        <Form.Control
                            as="textarea"
                            rows={1}
                            value={formData.description}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    description: e.target.value,
                                })
                            }
                        />
                    </InputGroup>
                </Col>
                {/* TEMPLATE */}
                <Col lg={6} className="mt-3">
                    <Form.Label>Report Template ID</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-file-list-3-line"></i>
                        </InputGroup.Text>
                        <div style={{ flex: 1 }}>
                            {isMounted ? (
                                <SpkSelect
                                    option={templateOptions}
                                    classNameprefix="Select2"
                                    mainClass="w-100"
                                    value={templateOptions.find(
                                        (x) =>
                                            x.value === formData.reportTemplateId
                                    )}
                                    onChange={(v) =>
                                        setFormData({
                                            ...formData,
                                            reportTemplateId:
                                                v?.value || null,
                                        })
                                    }
                                    isLoading={isLoading}
                                />
                            ) : (
                                <div className="form-control">Loading...</div>
                            )}
                        </div>
                    </InputGroup>
                </Col>

                {/* CREATOR */}
                <Col lg={6} className="mt-3">
                    <Form.Label>Creator ID</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-user-add-line"></i>
                        </InputGroup.Text>
                        <div style={{ flex: 1 }}>
                            <SpkSelect
                                option={creatorOptions}
                                classNameprefix="Select2"
                                mainClass="w-100"
                                value={creatorOptions.find(
                                    (x) => x.value === creatorId
                                )}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        creatorId: v?.value || null,
                                    })
                                }
                                isLoading={usersLoading}
                            />
                        </div>
                    </InputGroup>
                </Col>

                {/* REVIEWER */}
                <Col lg={6} className="mt-3">
                    <Form.Label>Reviewer ID</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-eye-line"></i>
                        </InputGroup.Text>
                        <div style={{ flex: 1 }}>
                            <SpkSelect
                                option={reviewerOptions}
                                classNameprefix="Select2"
                                mainClass="w-100"
                                value={reviewerOptions.find(
                                    (x) => x.value === reviewerId
                                )}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        reviewerId: v?.value || null,
                                    })
                                }
                                isLoading={usersLoading}
                            />
                        </div>
                    </InputGroup>
                </Col>

                {/* APPROVER */}
                <Col lg={6} className="mt-3">
                    <Form.Label>Approver ID</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-checkbox-circle-line"></i>
                        </InputGroup.Text>
                        <div style={{ flex: 1 }}>
                            <SpkSelect
                                option={approverOptions}
                                classNameprefix="Select2"
                                mainClass="w-100"
                                value={approverOptions.find(
                                    (x) => x.value === approverId
                                )}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        approverId: v?.value || null,
                                    })
                                }
                                isLoading={usersLoading}
                            />
                        </div>
                    </InputGroup>
                </Col>

                {/* PUBLISHER */}
                <Col lg={6} className="mt-3">
                    <Form.Label>Publisher ID</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-upload-cloud-line"></i>
                        </InputGroup.Text>
                        <div style={{ flex: 1 }}>
                            <SpkSelect
                                option={publisherOptions}
                                classNameprefix="Select2"
                                mainClass="w-100"
                                value={publisherOptions.find(
                                    (x) => x.value === publisherId
                                )}
                                onChange={(v) =>
                                    setFormData({
                                        ...formData,
                                        publisherId: v?.value || null,
                                    })
                                }
                                isLoading={usersLoading}
                            />
                        </div>
                    </InputGroup>
                </Col>
                {/* Start Date */}
                <Col lg={6} className="mt-3">
                    <Form.Label>Planned Start Date</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-calendar-line"></i>                        </InputGroup.Text>
                        <Form.Control
                            type="date"
                            value={formData.plannedStartDate}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    plannedStartDate: e.target.value,
                                })
                            }
                        />
                    </InputGroup>
                </Col>

                {/* End Date */}
                <Col lg={6} className="mt-3">
                    <Form.Label>Planned End Date</Form.Label>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="ri-calendar-2-line"></i>
                        </InputGroup.Text>
                        <Form.Control
                            type="date"
                            value={formData.plannedEndDate}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    plannedEndDate: e.target.value,
                                })
                            }
                        />
                    </InputGroup>
                </Col>
            </Row>

            <div className="d-flex justify-content-end mt-3">
                <LoadingButton
                    isLoading={isSubmitting}
                    onClick={() => onSubmit(formData)}
                >
                    Create Project
                </LoadingButton>
            </div>
        </>
    );
};

export default CreateProjectForm;