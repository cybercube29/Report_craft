"use client";

import { useState } from "react";
import ObservationSection from "@/components/(AppLayout)/(User)/(MyProject)/my-projects/view/web-application/dynamic-page/ObservationSection";
import ProofOfConceptSection from "@/components/(AppLayout)/(User)/(MyProject)/my-projects/view/web-application/dynamic-page/ProofOfConceptSection";
import { Button } from "react-bootstrap";
import { useRouter } from "next/navigation";
import { GetReportVersionById } from "@/service/api";
import { SaveReportDataAPI } from "@/service/api"; // ✅ import
import toast from "react-hot-toast";

export default function AddObservationPage() {
    const router = useRouter();

    // ================= STATE =================
    const [observations, setObservations] = useState([
        {
            id: Date.now(),
            number: "01",
            title: "",
        },
    ]);

    const [pocs, setPocs] = useState([
        {
            id: Date.now(),
            number: "01",
            TITLE: "",
        },
    ]);

    // ================= OBS =================
    const handleObservationChange = (id, field, value) => {
        setObservations((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, [field]: value } : item
            )
        );
    };

    const handleDeleteObservation = (id) => {
        setObservations((prev) =>
            prev
                .filter((o) => o.id !== id)
                .map((item, index) => ({
                    ...item,
                    number: String(index + 1).padStart(2, "0"),
                }))
        );
    };

    // ================= POC =================
    const handlePOCChange = (id, field, value) => {
        setPocs((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, [field]: value } : item
            )
        );
    };

    const handleDeletePOC = (id) => {
        setPocs((prev) => prev.filter((p) => p.id !== id));
    };

    // ================= SAVE =================
    const handleSave = async () => {
        try {
            const reportVersionId = 5; // TODO: dynamic kar

            // 🔥 STEP 1: FETCH OLD DATA
            const res = await GetReportVersionById(reportVersionId);

            const oldRaw = res?.data?.data?.reportData;

            let oldData = {};

            if (oldRaw) {
                try {
                    oldData =
                        typeof oldRaw === "string"
                            ? JSON.parse(oldRaw)
                            : oldRaw;
                } catch (e) {
                    console.error("❌ parse error", e);
                    oldData = {};
                }
            }

            // 🔥 STEP 2: MERGE DATA
            const mergedObservations = [
                ...(oldData?.observations || []),
                ...observations,
            ];

            const mergedPOC = [
                ...(oldData?.proofOfConcept || []),
                ...pocs,
            ];

            // 🔥 STEP 3: FINAL PAYLOAD
            const finalData = {
                ...oldData, // 👈 IMPORTANT (other sections safe)
                observations: mergedObservations,
                proofOfConcept: mergedPOC,
            };

            console.log("🔥 MERGED DATA:", finalData);

            // 🔥 STEP 4: SAVE
            await SaveReportDataAPI(reportVersionId, {
                reportData: JSON.stringify(finalData),
            });

            toast.success("Added successfully 🚀");
            router.back();

        } catch (err) {
            console.error("❌ Save failed:", err);
            toast.error("Save failed ❌");
        }
    };

    return (
        <div className="p-4">

            <h4 className="mb-4">Add Observation + POC</h4>

            {/* OBS */}
            {observations.map((obs, index) => (
                <ObservationSection
                    key={obs.id}
                    number={index + 1}
                    observation={obs}
                    onChange={handleObservationChange}
                    onDelete={() => handleDeleteObservation(obs.id)}
                />
            ))}

            {/* POC */}
            {pocs.map((poc, index) => (
                <ProofOfConceptSection
                    key={poc.id}
                    number={index + 1}
                    poc={poc}
                    onChange={handlePOCChange}
                    onDelete={() => handleDeletePOC(poc.id)}
                />
            ))}

            {/* ACTIONS */}
            <div className="text-end mt-4 d-flex gap-2 justify-content-end">
                <Button variant="secondary" onClick={() => router.back()}>
                    Cancel
                </Button>

                <Button variant="primary" onClick={handleSave}>
                    Save Observation
                </Button>
            </div>
        </div>
    );
}