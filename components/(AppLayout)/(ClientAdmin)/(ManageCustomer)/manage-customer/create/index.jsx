"use client";

import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import { useRouter } from "next/navigation";
import { CreateCustomerAPI } from "@/service/api";
import CreateCustomerForm from "./CreateCustomerForm.jsx";

import { useDispatch, useSelector } from "react-redux";
import { getUsersByClient } from "@/shared/redux/clientUserList/thunk.js";
import { useUserInfo } from "@/shared/hooks/userInfo/useUserInfo";

const CreateClientCustomerFC = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const { clientId } = useUserInfo();

    const { data: users = [] } = useSelector((state) => state.ClientUserList);

    const [formData, setFormData] = useState({
        customerName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
        url: "",
        industry: "",
        description: "",
        logo: "",
        assigneeId: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    /* ================= FETCH USERS ================= */

    useEffect(() => {
        if (!clientId) return;
        dispatch(getUsersByClient(clientId));
    }, [clientId, dispatch]);

    /* ================= DEFAULT ASSIGNEE ================= */

    useEffect(() => {
        if (users?.length) {
            setFormData((prev) => ({
                ...prev,
                assigneeId: users[0].userId, // 🔥 auto select first user
            }));
        }
    }, [users]);

    /* ================= PAYLOAD ================= */

    const buildPayload = () => {
        return {
            name: formData.customerName?.trim(),
            email: formData.email?.toLowerCase().trim(),
            phone: formData.phone?.replace(/\D/g, "").slice(-10),
            address: formData.address?.trim(),
            city: formData.city?.trim(),
            state: formData.state?.trim(),
            zipCode: formData.zipCode?.trim(),
            country: formData.country?.trim(),
            website: formData.url?.trim() || null,
            industry: formData.industry || "Technology",
            description: formData.description || "",
            assigneeId: Number(formData.assigneeId), // 🔥 IMPORTANT
            logo: formData.logo || "",
        };
    };

    /* ================= SUBMIT ================= */

    const handleSubmit = async () => {
        try {
            setIsSubmitting(true);

            const payload = buildPayload();

            console.log("🔥 CUSTOMER PAYLOAD:", payload);

            const response = await CreateCustomerAPI(payload);

            if (response?.data) {
                toast.success("Customer created successfully 🚀");
                router.push("/manage-customer");
            } else {
                toast.error("Failed to create customer ❌");
            }

        } catch (error) {
            console.error(error);
            toast.error(error?.response?.data?.message || "Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Create Customer"
                activepage="Manage Customer"
            />

            <div className="card shadow-sm border-0">
                <div className="card-body">
                    <CreateCustomerForm
                        formData={formData}
                        setFormData={setFormData}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                        users={Array.isArray(users) ? users : []} // 🔥 safe users array
                    />
                </div>
            </div>
        </>
    );
};

export default CreateClientCustomerFC;