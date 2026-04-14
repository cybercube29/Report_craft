"use client";

import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";
import { Form, Table } from "react-bootstrap";

const CoverPageSection = ({
    coverData,
    setCoverData,
    projectData // 🔥 API data
}) => {

    // 🔥 MANUAL CHANGE (unchanged)
    const handleChange = (e) => {
        const { name, value } = e.target;

        setCoverData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <SectionCard title="Cover Page">

            {/* 🔹 LOGO + CONFIDENTIAL */}
            <div className="d-flex justify-content-between align-items-start mb-5">
                <img
                    src="/assets/logo2.jpg"
                    alt="Company Logo"
                    style={{ height: "60px", objectFit: "contain" }}
                />
            </div>

            {/* 🔹 LARGE EMPTY SPACE LIKE SCREENSHOT */}
            <div style={{ minHeight: "100px" }}></div>

            {/* 🔹 BOTTOM INFO TABLE */}
            <Table bordered className="mt-2">
                <tbody>

                    <tr>
                        <td
                            className="fw-bold text-white"
                            style={{ backgroundColor: "#0f3d4c", width: "40%" }}
                        >
                            Report Release Date
                        </td>
                        <td>
                            <Form.Control
                                type="date"
                                name="releaseDate"
                                value={coverData.releaseDate || ""}
                                onChange={handleChange}
                                className="border-0 shadow-none"
                                required
                            />
                        </td>
                    </tr>

                    <tr>
                        <td
                            className="fw-bold text-white"
                            style={{ backgroundColor: "#0f3d4c" }}
                        >
                            Type of Audit
                        </td>
                        <td>
                            <Form.Control
                                type="text"
                                name="auditType"
                                value={coverData.auditType || ""}
                                onChange={handleChange}
                                className="border-0 shadow-none"
                                placeholder="e.g. PCI-DSS"
                                required
                            />
                        </td>
                    </tr>

                    <tr>
                        <td
                            className="fw-bold text-white"
                            style={{ backgroundColor: "#0f3d4c" }}
                        >
                            Type of Audit Report
                        </td>
                        <td>
                            <Form.Control
                                type="text"
                                name="auditReportType"
                                value={coverData.auditReportType || ""}
                                onChange={handleChange}
                                className="border-0 shadow-none"
                                placeholder="e.g. Initial Assessment"
                                required
                            />
                        </td>
                    </tr>

                    <tr>
                        <td
                            className="fw-bold text-white"
                            style={{ backgroundColor: "#0f3d4c" }}
                        >
                            Period
                        </td>
                        <td>
                            <Form.Control
                                type="text"
                                name="period"
                                value={coverData.period || ""}
                                onChange={handleChange}
                                className="border-0 shadow-none"
                                placeholder="e.g. Jan 2026 - Feb 2026"
                                required
                            />
                        </td>
                    </tr>

                </tbody>
            </Table>

            <div style={{ minHeight: "70px" }}></div>

        </SectionCard>
    );
};

export default CoverPageSection;