"use client";

import { Form, Button } from "react-bootstrap";
import { useEffect, useMemo, useRef, useState } from "react";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";
import { uploadReportFileAPI, getReportFileStreamAPI } from "@/service/api";

const pad2 = (v) => String(v ?? "").padStart(2, "0");

const ProofOfConceptSection = ({ number, poc, onChange, onDelete }) => {
    const addFilesRef = useRef(null);
    const [page, setPage] = useState(1);
    const [imageSrc, setImageSrc] = useState("");
    const [loading, setLoading] = useState(false);

    const pocId = poc?.NUMBER ?? poc?.number ?? "01";
    const pocIndex = poc?.POC_INDEX ?? poc?.pocIndex ?? 1;
    const obsNo = number ?? poc?.number ?? poc?.NUMBER ?? 1;

    // ✅ FIXED (no space)
    const imageKey = `POC_${pad2(pocId)}_P${String(pocIndex)}`;

    // ✅ FILTER blob URLs
    const images = useMemo(() => {
        const arr = poc?.[imageKey];
        if (!Array.isArray(arr)) return [];

        return arr
            .map(img => {
                if (typeof img === "string") {
                    return { path: img }; // 🔥 convert string → object
                }
                return img;
            })
            .filter(img => img?.path && !img.path.startsWith("blob:"));
    }, [poc, imageKey]);

    const maxPage = Math.max(1, images.length);

    const handleFieldChange = (field, value) => {
        onChange(poc.id, field, value);
    };

    // ✅ FIXED placeholder
    useEffect(() => {
        const expectedPlaceholder = `{{IMAGE:${imageKey}}}`;

        if (poc?.IMAGE !== expectedPlaceholder) {
            handleFieldChange("IMAGE", expectedPlaceholder);
        }
        if (!Array.isArray(poc?.[imageKey])) {
            handleFieldChange(imageKey, []);
        }
    }, [imageKey]);

    useEffect(() => {
        if (page > maxPage) setPage(maxPage);
        if (page < 1) setPage(1);
    }, [page, maxPage]);

    const reindexFigures = (list) => {
        const n = parseInt(obsNo, 10) || 1;
        return list.map((it, idx) => ({
            ...it,
            figure_number: `${n}.${idx + 1}`, // ✅ FIXED
        }));
    };

    const currentIndex = page - 1;
    const current = images[currentIndex] || null;

    // ================= UPLOAD =================
    const uploadImageToServer = async (file) => {
        try {
            const formData = new FormData();

            formData.append("file", file);
            formData.append("fileName", file.name);
            formData.append("subject", "POC Image");
            formData.append("fileType", file.type);
            formData.append("reportVersionId", poc?.reportVersionId || 5);

            const res = await uploadReportFileAPI(formData);

            return res?.data?.data?.filePath;
        } catch (err) {
            console.error("❌ Upload failed:", err?.response?.data || err);
            return null;
        }
    };

    // ================= STREAM =================
    const getImageSrc = async (path) => {
        try {
            if (!path || path.startsWith("blob:")) return "";

            const res = await getReportFileStreamAPI(path);
            const blob = res?.data || res;

            if (!(blob instanceof Blob)) {
                console.error("❌ Not a blob:", blob);
                return "";
            }

            if (blob.type === "application/json") {
                const text = await blob.text();
                console.error("❌ Backend error:", text);
                return "";
            }

            return URL.createObjectURL(blob);
        } catch (err) {
            console.error("❌ Image load failed:", err);
            return "";
        }
    };

    // ================= LOAD IMAGE =================
    useEffect(() => {
        // 🔥 RESET FIRST
        setImageSrc("");

        if (!current?.path) return;

        let url = "";

        const load = async () => {
            setLoading(true);

            const src = await getImageSrc(current.path);
            url = src;
            setImageSrc(src);

            setLoading(false);
        };

        load();

        return () => {
            if (url) URL.revokeObjectURL(url);
        };
    }, [current?.path]);

    // ================= ADD =================
    const addImagesFromFiles = async (fileList) => {
        const files = Array.from(fileList || []);
        if (!files.length) return;

        const next = [...images];

        for (const file of files) {
            const uploadedPath = await uploadImageToServer(file);
            if (!uploadedPath) continue;

            next.push({
                path: uploadedPath, // ✅ correct
                height_cm: 6,
                figure_number: "",
                figure_title: "",
                fileName: file.name || uploadedPath.split("/").pop(), // 🔥 fallback fix
            });
        }

        const reindexed = reindexFigures(next);
        handleFieldChange(imageKey, reindexed);

        setPage(reindexed.length - files.length + 1);

        if (addFilesRef.current) addFilesRef.current.value = "";
    };

    // ================= REPLACE =================
    // const replaceCurrentImage = async (file) => {
    //     if (!file) return;

    //     const uploadedPath = await uploadImageToServer(file);
    //     if (!uploadedPath) return;

    //     const next = images.map((it, idx) =>
    //         idx === currentIndex
    //             ? { ...it, path: uploadedPath, fileName: file.name }
    //             : it
    //     );

    //     handleFieldChange(imageKey, reindexFigures(next));
    // };

    const updateCurrent = (patch) => {
        if (!images.length) return;

        const next = images.map((it, idx) =>
            idx === currentIndex ? { ...it, ...patch } : it
        );

        handleFieldChange(imageKey, reindexFigures(next));
    };

    const removeCurrentImage = () => {
        if (!images.length) return;

        const next = images.filter((_, idx) => idx !== currentIndex);
        const reindexed = reindexFigures(next);

        handleFieldChange(imageKey, reindexed);
        setPage((p) => Math.min(p, reindexed.length || 1));
    };

    return (
        <SectionCard title={`Proof of Concept ${pocId}: ${poc?.TITLE || poc?.title || "Untitled"}`}>
            <div className="text-end mb-3">
                <Button variant="outline-danger" size="sm" onClick={onDelete}>
                    Delete POC
                </Button>
            </div>

            <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Control
                    value={poc?.TITLE ?? poc?.title ?? ""}
                    onChange={(e) => handleFieldChange("TITLE", e.target.value)}
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    value={poc?.DESCRIPTION ?? poc?.description ?? ""}
                    onChange={(e) => handleFieldChange("DESCRIPTION", e.target.value)}
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Affected URL</Form.Label>
                <Form.Control
                    value={poc?.URL ?? poc?.url ?? ""}
                    onChange={(e) => handleFieldChange("URL", e.target.value)}
                />
            </Form.Group>

            {/* Toolbar */}
            <div className="d-flex align-items-center justify-content-between mb-2">
                <div className="fw-semibold">
                    POC Images {images.length ? `(${page}/${images.length})` : "(0)"}
                </div>

                <div className="d-flex gap-2">
                    <Form.Control
                        ref={addFilesRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => addImagesFromFiles(e.target.files)}
                        style={{ display: "none" }}
                    />
                    <Button variant="primary" size="sm" onClick={() => addFilesRef.current?.click()}>
                        + Add Image (s)
                    </Button>

                    <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={removeCurrentImage}
                        disabled={!images.length}
                    >
                        Remove Current
                    </Button>
                </div>
            </div>

            {/* Caption */}
            <Form.Group className="mb-3">
                <Form.Label>Figure Title (Caption)</Form.Label>
                <Form.Control
                    value={current?.figure_title ?? ""}
                    onChange={(e) => updateCurrent({ figure_title: e.target.value })}
                    disabled={!images.length}
                />
            </Form.Group>
            <div className="mt-3">
                <div
                    className="border p-2 bg-white d-flex justify-content-center align-items-center"
                    style={{
                        height: 350,              // 🔥 FIXED HEIGHT
                        overflow: "hidden",       // 🔥 clean UI
                    }}
                >

                    {loading ? (
                        <div>Loading image...</div>   // ✅ simple loader
                    ) : imageSrc ? (
                        <img
                            src={imageSrc}
                            alt={`Figure ${current?.figure_number}`}
                            style={{
                                maxWidth: "100%",         // ✅ full width fit
                                maxHeight: "100%",        // ✅ full height fit
                                objectFit: "contain",     // 🔥 FULL IMAGE visible (NO CROP)
                            }}
                        />
                    ) : (
                        <div className="text-muted">No image selected</div>
                    )}

                </div>

                {!loading && (
                    <div className="text-center mt-2" style={{ fontSize: 13 }}>
                        <span className="fw-semibold">
                            Figure {current?.figure_number} – {current?.figure_title || "Untitled Figure"}
                        </span>
                    </div>
                )}
            </div>

            {/* Pagination */}
            <div className="d-flex justify-content-between mt-4">
                <Button
                    variant="secondary"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1 || !images.length}
                >
                    Previous
                </Button>

                <Button
                    variant="primary"
                    onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
                    disabled={page === maxPage || !images.length}
                >
                    Next
                </Button>
            </div>
        </SectionCard>
    );

};

export default ProofOfConceptSection;
