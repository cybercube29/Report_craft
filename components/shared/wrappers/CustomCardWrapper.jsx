import React from "react";
import { Button, Card } from "react-bootstrap";

const CustomCardWrapper = ({
    title,
    children,
    showSampleButton = false,
}) => {
    const SampleDownload = () => {
        const headers = ["ID", "Title", "Description", "Status"];
        const rows = [
            [1, "Sample Threat 1", "Unauthorized Access", "Active"],
            [2, "Sample Threat 2", "Data Leakage", "Resolved"],
        ];

        const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join(
            "\n"
        );
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "sample_data.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <Card className="custom-card">
            <Card.Header>
                <div className="d-flex justify-content-between align-items-center w-100">
                    <h5 className="mb-0 fw-medium text-decoration-underline">{title}</h5>

                    {showSampleButton && (
                        <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={SampleDownload}
                            className="d-flex align-items-center gap-1"
                        >
                            <i className="ri-download-2-line"></i> Download Sample
                        </Button>
                    )}
                </div>
            </Card.Header>

            <Card.Body>{children}</Card.Body>
        </Card>
    );
};

export default CustomCardWrapper;
