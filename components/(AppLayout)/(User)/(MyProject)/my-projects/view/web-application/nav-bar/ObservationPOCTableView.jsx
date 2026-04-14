"use client";

import React, { useState } from "react";
import ReactTable from "@/components/shared/react-table/ReactTable";
import ObservationPOCCanvas from "../observation-poc/ObservationPOCCanvas";
import {
    getObservationColumns,
    getPOCColumns
} from "../observation-poc/observationColumns";
import { Button } from "react-bootstrap";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const ObservationPOCTableView = ({
    observations = [],
    setObservations,
    proofOfConcept = [],
    setProofOfConcept,
    saveReportToBackend,
    handleAddObservation,
    canEdit = false,
}) => {
    const router = useRouter();

    const [showCanvas, setShowCanvas] = useState(false);
    const [formData, setFormData] = useState({
        observation: {},
        poc: {}
    });

    const [previewImage, setPreviewImage] = useState(null);
    const [saving, setSaving] = useState(false);

    console.log("📋 ObservationPOCTableView render:", {
        canEdit,
        observationsCount: observations?.length,
        proofOfConceptCount: proofOfConcept?.length,
    });

    const handleAddClick = () => {
        console.log("➕ Add Observation button clicked", { canEdit });

        if (!canEdit) {
            toast.error("You do not have permission to add observation in this version.");
            return;
        }

        if (typeof handleAddObservation === "function") {
            handleAddObservation();
            return;
        }

        router.push("/my-projects/add-observation");
    };

    const handleView = (item, type) => {
        console.log("👁️ Opening canvas for:", { item, type });

        let observationData = {};
        let pocData = {};

        if (type === "observation") {
            observationData = item;
            pocData = proofOfConcept.find((p) => p.obsId === item.id) || {};
        }

        if (type === "poc") {
            pocData = item;
            observationData = observations.find((o) => o.id === item.obsId) || {};
        }

        setFormData({
            observation: observationData,
            poc: pocData,
        });

        setShowCanvas(true);
    };

    const handleDelete = async (item, type) => {
        console.log("🗑️ Delete clicked:", { item, type, canEdit });

        if (!canEdit) {
            toast.error("You do not have permission to delete in this version.");
            return;
        }

        try {
            let updatedObservations = observations;
            let updatedPOC = proofOfConcept;

            if (type === "observation") {
                updatedObservations = observations
                    .filter((obs) => obs.id !== item.id)
                    .map((obs, index) => ({
                        ...obs,
                        number: String(index + 1).padStart(2, "0"),
                    }));

                setObservations(updatedObservations);

                updatedPOC = proofOfConcept.filter((p) => p.obsId !== item.id);
                setProofOfConcept(updatedPOC);
            }

            if (type === "poc") {
                updatedPOC = proofOfConcept.filter((poc) => poc.id !== item.id);
                setProofOfConcept(updatedPOC);
            }

            if (saveReportToBackend) {
                await saveReportToBackend("DRAFT", {
                    observations: updatedObservations,
                    proofOfConcept: updatedPOC,
                });
            }
        } catch (err) {
            console.error("❌ Delete failed:", err);
        }
    };

    const handleSave = async () => {
        console.log("💾 handleSave canvas data:", { formData, canEdit });

        if (!canEdit) {
            toast.error("You do not have permission to edit in this version.");
            return;
        }

        if (saving) return;
        setSaving(true);

        try {
            const { observation, poc } = formData;

            if (observation?.id) {
                setObservations((prev) =>
                    prev.map((item) => (item.id === observation.id ? observation : item))
                );
            }

            if (poc?.id) {
                setProofOfConcept((prev) =>
                    prev.map((item) => (item.id === poc.id ? poc : item))
                );
            }

            if (saveReportToBackend) {
                await saveReportToBackend("DRAFT");
            }

            setShowCanvas(false);
        } catch (err) {
            console.error("❌ Save failed:", err);
        } finally {
            setSaving(false);
        }
    };


    const exportToCSV = (data = []) => {
        if (!data.length) {
            toast.error("No data to export ❌");
            return;
        }

        // 🔥 headers auto detect
        const headers = Object.keys(data[0]);

        const csvRows = [
            headers.join(","), // header row
            ...data.map(row =>
                headers.map(field => {
                    let value = row[field] ?? "";

                    // 🔥 escape commas & quotes
                    value = String(value).replace(/"/g, '""');

                    return `"${value}"`;
                }).join(",")
            )
        ];

        const csvContent = csvRows.join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "observations.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const tableAction = (
        <div className="d-flex justify-content-end gap-2">

            {/* 🔥 EXPORT CSV */}
            <Button
                variant="success"
                size="sm"
                onClick={() => exportToCSV(observations)}
            >
                <i className="ri-download-line me-1"></i>
                Export CSV
            </Button>

            {/* 🔥 ADD BUTTON */}
            <Button
                variant="primary"
                size="sm"
                onClick={handleAddClick}
                disabled={!canEdit}
            >
                <i className="ri-add-line me-1"></i>
                Add Observation
            </Button>
        </div>
    );

    return (
        <div className="p-4">
            <ReactTable
                title="Observation List"
                data={observations || []}
                columns={getObservationColumns(handleView, handleDelete)}
                tableAction={tableAction}
                noDataComponent={
                    <tr>
                        <td colSpan="100%" className="text-center py-4">
                            No Data Present ❌
                            <div className="mt-2">
                                <Button size="sm" onClick={handleAddClick} disabled={!canEdit}>
                                    + Add Observation
                                </Button>
                            </div>
                        </td>
                    </tr>
                }
            />

            <ObservationPOCCanvas
                show={showCanvas}
                onClose={() => setShowCanvas(false)}
                formData={formData}
                setFormData={setFormData}
                handleSave={handleSave}
                previewImage={previewImage}
                setPreviewImage={setPreviewImage}
                saving={saving}
                canEdit={canEdit}
            />
        </div>
    );
};

export default ObservationPOCTableView;