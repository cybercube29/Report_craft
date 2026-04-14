"use client";

import { Row, Col } from "react-bootstrap";

const ReportStepper = ({ status }) => {
    const steps = [
        { key: "DRAFT", label: "Draft" },
        { key: "UNDER_REVIEW", label: "Review" },
        { key: "APPROVED", label: "Approved" },
        { key: "PUBLISHED", label: "Publish" },
    ];

    const currentIndex = steps.findIndex((s) => s.key === status);

    return (
        <div className="w-100 px-2">
            <div className="d-flex align-items-center justify-content-between position-relative">

                {steps.map((step, index) => {
                    const isActive = index <= currentIndex;

                    return (
                        <div
                            key={step.key}
                            className="d-flex flex-column align-items-center flex-fill position-relative"
                        >

                            {/* 🔥 LINE (BACKGROUND) */}
                            {index !== steps.length - 1 && (
                                <div
                                    style={{
                                        position: "absolute",
                                        top: 10, // 🔥 PERFECT ALIGNMENT
                                        left: "50%",
                                        width: "100%",
                                        height: 2,
                                        zIndex: 0,
                                        backgroundColor:
                                            index < currentIndex
                                                ? "#20c997"
                                                : "#e5e7eb",
                                    }}
                                />
                            )}

                            {/* 🔥 CIRCLE */}
                            <div
                                style={{
                                    width: 24,
                                    height: 24,
                                    borderRadius: "50%",
                                    backgroundColor: isActive
                                        ? "#20c997"
                                        : "#d1d5db",
                                    color: "#fff",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 11,
                                    fontWeight: 600,
                                    zIndex: 1, // 🔥 ABOVE LINE
                                }}
                            >
                                {index + 1}
                            </div>

                            {/* 🔥 LABEL */}
                            <div
                                style={{
                                    fontSize: 11,
                                    marginTop: 6,
                                    color: isActive ? "#20c997" : "#6b7280",
                                }}
                            >
                                {step.label}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ReportStepper;