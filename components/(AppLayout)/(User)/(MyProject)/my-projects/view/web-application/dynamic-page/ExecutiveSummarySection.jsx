"use client";

import { Form, Button } from "react-bootstrap";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";
import DynamicTable from "@/components/shared/page-wrapper-report/DynamicTable";

const ExecutiveSummarySection = ({
    executiveSummary,
    setExecutiveSummary
}) => {

    const handleChange = (id, field, value) => {
        const updated = executiveSummary.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        );
        setExecutiveSummary(updated);
    };

    const createEmptyRow = () => ({
        id: Date.now(),
        affectedAsset: "",
        title: "",
        cwe: "",
        severity: "",
        recommendation: "",
        reference: "",
        newOrRepeat: ""
    });

    const addRow = () => {
        setExecutiveSummary([
            ...executiveSummary,
            createEmptyRow()
        ]);
    };

    const deleteRow = (id) => {
        const updated = executiveSummary.filter(
            item => item.id !== id
        );

        if (updated.length === 0) {
            setExecutiveSummary([createEmptyRow()]);
            return;
        }

        setExecutiveSummary(updated);
    };

    return (
        <SectionCard
            title="Executive Summary"
            onAdd={addRow}
            addLabel="Add Finding"
        >
            <p className="fs-5 fw-semibold mt-3 mb-4">
                No Critical, High & Medium severity vulnerability were found. Following is the Executive Summary of Low severity vulnerability:
            </p>
            <DynamicTable
                columns={[
                    "S.No",
                    "Affected Asset / URL",
                    "Vulnerability Title",
                    "CWE",
                    "Severity",
                    "Recommendation",
                    "Reference",
                    "New / Repeat",
                    "Action"
                ]}
                data={executiveSummary}
                renderRow={(item, index) => (
                    <tr key={item.id}>
                        <td>{index + 1}</td>

                        <td>
                            <Form.Control
                                value={item.affectedAsset}
                                placeholder="https://example.com"
                                onChange={(e) =>
                                    handleChange(item.id, "affectedAsset", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={item.title}
                                placeholder="Enter Vulnerability Title"
                                onChange={(e) =>
                                    handleChange(item.id, "title", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={item.cwe}
                                placeholder="CWE-1104"
                                onChange={(e) =>
                                    handleChange(item.id, "cwe", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Select
                                value={item.severity}
                                onChange={(e) =>
                                    handleChange(item.id, "severity", e.target.value)
                                }
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                                <option value="Critical">Critical</option>
                            </Form.Select>
                        </td>

                        <td>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                value={item.recommendation}
                                placeholder="Enter Recommendation"
                                onChange={(e) =>
                                    handleChange(item.id, "recommendation", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={item.reference}
                                placeholder="https://cwe.mitre.org/..."
                                onChange={(e) =>
                                    handleChange(item.id, "reference", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Select
                                value={item.newOrRepeat}
                                onChange={(e) =>
                                    handleChange(item.id, "newOrRepeat", e.target.value)
                                }
                            >
                                <option value="">Select</option>
                                <option value="New">New</option>
                                <option value="Repeat">Repeat</option>
                            </Form.Select>
                        </td>

                        <td>
                            <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => deleteRow(item.id)}
                            >
                                Delete
                            </Button>
                        </td>
                    </tr>
                )}
            />
        </SectionCard>
    );
};

export default ExecutiveSummarySection;