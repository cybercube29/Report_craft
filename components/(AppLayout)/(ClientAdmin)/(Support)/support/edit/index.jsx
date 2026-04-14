"use client";

import LoadingButton from "@/components/shared/common/LoadingButton";
import CustomCardWrapper from "@/components/shared/wrappers/CustomCardWrapper";
import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import { useState } from "react";
import {
    Col,
    Form,
    InputGroup,
    Row
} from "react-bootstrap";

const SupportEditComponent = () => {
    const initialData = {
        subject: "User unable to login",
        type: "Query",
        priority: "High",
        overview: "i was not able to login in my account . please help me out as soon as possible",

    };

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState(initialData);

    const handleSubmit = async (data) => {
        setIsSubmitting(true);
        setIsSubmitting(false);
    };
    const typeOptions = [
        { value: "Feedback", label: "Feedback" },
        { value: "Suggestion", label: "Suggestion" },
        { value: "Query", label: "Query" },
    ];

    const priorityOptions = [
        { value: "High", label: "High" },
        { value: "Moderate", label: "Moderate" },
        { value: "Low", label: "Low" },
    ];

    return (
        <>
            <Pageheader
                title="Dashboard"
                // subtitle={"Edit Support List"}
                subtitleLink={"/support"}
                currentpage={"Edit Support List"}
            />

           <Row>
            <Col lg={6}>
             <CustomCardWrapper title={"Edit Support"}>
                <Row className="g-3">
                    <Col lg={4}>
                        <Form.Label>Subject</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <i className="ri-hashtag"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Enter subject"
                                value={formData.subject}
                                onChange={(e) =>
                                    setFormData({ ...formData, subject: e.target.value })
                                }
                            />
                        </InputGroup>
                    </Col>


                    {/* type */}
                    <Col lg={4}>
                        <Form.Label>Type</Form.Label>
                        <InputGroup className="flex-nowrap">
                            <InputGroup.Text>
                                <i className="ri-stack-fill"></i>
                            </InputGroup.Text>
                            <SpkSelect
                                option={typeOptions}
                                classNameprefix={"Select2"}
                                menuplacement="auto"
                                mainClass="w-100"
                                value={typeOptions.find(
                                    (x) => x.value === formData.type
                                )}
                                onChange={(v) =>
                                    setFormData({ ...formData, type: v?.value || "" })
                                }
                            />
                        </InputGroup>
                    </Col>


                    {/* Priority */}
                    <Col lg={4}>
                        <Form.Label>Priority</Form.Label>
                        <InputGroup className="flex-nowrap">
                            <InputGroup.Text>
                                <i className="ri-checkbox-line"></i>
                            </InputGroup.Text>
                            <SpkSelect
                                option={priorityOptions}
                                classNameprefix={"Select2"}
                                menuplacement="auto"
                                mainClass="w-100"
                                value={priorityOptions.find((x) => x.value === formData.priority)}
                                onChange={(v) =>
                                    setFormData({ ...formData, priority: v?.value || "" })
                                }
                            />
                        </InputGroup>
                    </Col>
                    {/* overview */}
                    <Col lg={12}>
                        <Form.Label>Overview</Form.Label>
                        <Form.Control
                            as="textarea"
                            placeholder="Enter brief overview"
                            rows={3}
                            value={formData.overview}
                            onChange={(e) =>
                                setFormData({ ...formData, overview: e.target.value })
                            }
                        />
                    </Col>



                    <Col lg={6}></Col>

                    <div className="d-flex justify-content-end mt-3">
                        <LoadingButton
                            isLoading={isSubmitting}
                            onClick={() => handleSubmit(formData)}
                        >
                            Update
                        </LoadingButton>
                    </div>
                </Row>
            </CustomCardWrapper>
            </Col>
           </Row>
        </>
    );
};

export default SupportEditComponent;
