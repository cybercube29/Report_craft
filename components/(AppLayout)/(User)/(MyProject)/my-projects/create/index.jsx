"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import CreateProjectForm from "./CreateProjectForm";
import { CreateProjectAPI } from "@/service/api";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { getAllProjects } from "@/shared/redux/allProject/thunk";

const CreateProjectFC = () => {

    const router = useRouter();
    const dispatch = useDispatch();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const initialData = {
        customerId: "",
        projectName: "",
        projectCode: "",
        description: "",
        reportTemplateId: "",
        creatorId: "",
        reviewerId: "",
        approverId: "",
        publisherId: "",
        plannedStartDate: "",
        plannedEndDate: "",
    };

    const [formData, setFormData] = useState(initialData);

    const handleSubmit = async (data) => {
        try {
            setIsSubmitting(true);

            console.log("🔥 CREATE PROJECT PAYLOAD:", data);

            const res = await CreateProjectAPI(data);

            if (res?.data) {
                toast.success("Project created successfully 🚀");

                // 🔥 IMPORTANT LINE (OPTION 2)
                dispatch(getAllProjects());

                router.replace("/my-projects");
            }

        } catch (err) {
            console.error(err);
            toast.error("Create project failed ❌");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Create Project"
                activepage="My Projects"
            />

            <div className="card shadow-sm border-0">
                <div className="card-body">

                    <CreateProjectForm
                        initialData={formData}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                    />

                </div>
            </div>
        </>
    );
};

export default CreateProjectFC;