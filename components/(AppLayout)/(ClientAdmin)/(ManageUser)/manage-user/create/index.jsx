"use client";

import React, { useEffect, useState } from "react";
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import CreateUserForm from "./CreateUserForm";
import { CreateUserAPI } from "@/service/api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { getAllClientDepartments } from "@/shared/redux/clientDepartment/thunk";
import { useUserInfo } from "@/shared/hooks/userInfo/useUserInfo";

const CreateUserFC = () => {
    const router = useRouter();
    const { clientId } = useUserInfo();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const initialData = {
        email: "",
        firstName: "",
        lastName: "",
        password: "",
        contactNumber: "",
        designation: "",
        departmentId: "",
        userProfile: ""
    };

    const [formData, setFormData] = useState(initialData);

    const dispatch = useDispatch();

    const { data: departments, isLoaded } = useSelector(
        (state) => state.ClientDepartment
    );

    useEffect(() => {
        if (!isLoaded) {
            dispatch(getAllClientDepartments());
        }
    }, [dispatch, isLoaded]);


    const departmentOptions = (departments || []).map((dept) => ({
        label: dept.departmentName,
        value: dept.id,
    }));



    // ✅ FORM SUBMIT
    const handleSubmit = async (data) => {
        try {
            console.log("🔥 FORM DATA:", data);

            if (!clientId) {
                toast.error("Client not loaded ❌");
                return;
            }

            if (!data.userProfile) {
                toast.error("Select user profile ❌");
                return;
            }

            if (!data.departmentId) {
                toast.error("Select department ❌");
                return;
            }

            setIsSubmitting(true);

            const payload = {
                email: data.email.toLowerCase().trim(),
                firstName: data.firstName.trim(),
                lastName: data.lastName.trim(),
                password: data.password,

                contactNumber: data.contactNumber.startsWith("+91")
                    ? data.contactNumber
                    : `+91${data.contactNumber}`,

                designation: data.designation?.trim(),

                // ✅ IMPORTANT
                clientId: Number(clientId),

                profileStatus: "active",

                // ✅ FIXED
                userProfiles: [data.userProfile.toUpperCase()],

                // ✅ FIXED
                departmentId: Number(data.departmentId)
            };

            console.log("🔥 FINAL PAYLOAD:", payload);

            const res = await CreateUserAPI(payload);

            console.log("🔥 API RESPONSE:", res?.data);

            if (res?.data?.success) {
                toast.success(res.data.message || "User created 🚀");
                router.push("/manage-user");
            } else {
                toast.error(res?.data?.message || "Failed ❌");
            }

        } catch (err) {
            console.error("❌ CREATE USER ERROR:", err);

            // 🔥 IMPORTANT: backend error show karo
            const msg =
                err?.response?.data?.message ||
                err?.response?.data?.error ||
                "Bad Request ❌";

            console.log("🔥 ERROR RESPONSE:", err?.response?.data);

            toast.error(msg);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Create User"
                activepage="Manage User"
            />

            <div className="card shadow-sm border-0">
                <div className="card-body">

                    <CreateUserForm
                        initialData={formData}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                        departmentOptions={departmentOptions}
                    />

                </div>
            </div>
        </>
    );
};

export default CreateUserFC;
