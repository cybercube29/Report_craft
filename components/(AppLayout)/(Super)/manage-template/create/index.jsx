"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import CreateTemplateForm from "./CreateTemplateForm";
import { CreateReportTemplateAPI } from "@/service/api";
import { useRouter } from "next/navigation";

const CreateTemplateFormFC = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        templateName: "",
        templateType: "",
        formId: "",
        description: "",
        file: null,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const resetForm = () => {
        setFormData({
            templateName: "",
            templateType: "",
            formId: "",
            description: "",
            file: null,
        });
    };

    const handleSubmit = async () => {
        try {
            const payload = {
                templateName: formData.templateName?.trim(),
                templateType: formData.templateType,
                formId: formData.formId?.trim(),
                description: formData.description?.trim() || "",
            };

            const multipartData = new FormData();

            // ✅ IMPORTANT: send JSON as application/json blob
            multipartData.append(
                "data",
                new Blob([JSON.stringify(payload)], { type: "application/json" })
            );

            multipartData.append("file", formData.file);

            console.log("is FormData:", multipartData instanceof FormData);
            console.log("data part:", payload);
            console.log("file part:", multipartData.get("file"));

            const response = await CreateReportTemplateAPI(multipartData);

            console.log("create template response:", response);

            if (response?.data?.success) {
                toast.success(response.data.message || "Template created successfully");
                resetForm();

                // 🚀 redirect
                router.push("/manage-template");
            } else {
                toast.error(
                    response?.data?.errors?.[0] ||
                    response?.data?.message ||
                    "Failed to create template"
                );
            }
        } catch (error) {
            console.error("Create template error:", error);
            toast.error("Something went wrong while creating template");
        }
    };

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Create Template"
                activepage="Manage Templates"
            />

            <div className="card shadow-sm border-0">
                <div className="card-body">
                    <CreateTemplateForm
                        formData={formData}
                        setFormData={setFormData}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                    />
                </div>
            </div>
        </>
    );
};

export default CreateTemplateFormFC;