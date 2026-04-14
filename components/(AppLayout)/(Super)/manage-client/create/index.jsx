"use client";

import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import React, { useState, useEffect } from "react";
import CreateClientForm from "./CreateClientForm";
import { CreateClientAdminAPI } from "@/service/api";
import toast from "react-hot-toast";
import Link from "next/link";
import { useDispatch } from "react-redux";

// ✅ ADD THIS
import { resetClientOverview } from "@/shared/redux/clientOverviewDetails/reducer";

const CreateClientFC = () => {
    const [loading, setLoading] = useState(false);
    const [redirect, setRedirect] = useState(false);

    const dispatch = useDispatch();

    const initialData = {
        companyName: "",
        url: "",
        companySize: "",
        adminFirstName: "",
        adminLastName: "",
        designation: "",
        loginemail: "",
        password: "",
        contactNumber: "",
        address: "",
        city: "",
        state: "",
        country: "",
        zipCode: "",
    };

    // ✅ AUTO LINK CLICK
    useEffect(() => {
        if (redirect) {
            document.getElementById("redirectBtn")?.click();
        }
    }, [redirect]);

    const handleSubmit = async (data) => {
        try {
            setLoading(true);

            const payload = {
                adminEmail: data.loginemail,
                adminPassword: data.password,
                adminFirstName: data.adminFirstName,
                adminLastName: data.adminLastName,
                adminContactNumber: data.contactNumber,
                adminDesignation: data.designation,

                companyName: data.companyName,
                email: data.loginemail,
                contactNumber: data.contactNumber,
                address: data.address,
                city: data.city,
                state: data.state,
                country: data.country,
                zipCode: data.zipCode,
                companyUrl: data.url,
                companySize: data.companySize || "SMALL",
            };

            console.log("🔥 FINAL PAYLOAD:", payload);

            const res = await CreateClientAdminAPI(payload);
            console.log("✅ RESPONSE:", res);

            toast.success("Client Created Successfully 🚀");

            // 🔥 MAIN FIX (IMPORTANT)
            dispatch(resetClientOverview());

            // ✅ redirect trigger
            setRedirect(true);

        } catch (err) {
            console.error(err);
            toast.error("Something went wrong ❌");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="Create Client"
                activepage="Manage Client"
            />

            <div className="card shadow-sm border-0">
                <div className="card-body">
                    <CreateClientForm
                        initialData={initialData}
                        onSubmit={handleSubmit}
                        isSubmitting={loading}
                    />
                </div>
            </div>

            {/* ✅ HIDDEN LINK REDIRECT */}
            {redirect && (
                <Link href="/manage-client">
                    <button id="redirectBtn" style={{ display: "none" }} />
                </Link>
            )}
        </>
    );
};

export default CreateClientFC;