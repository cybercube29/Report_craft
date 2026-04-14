"use client";

import { Form, Button } from "react-bootstrap";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";
import DynamicTable from "@/components/shared/page-wrapper-report/DynamicTable";

const TestCasesSection = ({
    testCases,
    setTestCases
}) => {

    const handleChange = (id, field, value) => {
        const updated = testCases.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        );

        setTestCases(updated);
    };

    const addRow = () => {
        setTestCases([
            ...testCases,
            {
                id: Date.now(),
                testCaseId: "",
                name: "",
                cweId: "",
                description: ""
            }
        ]);
    };

    const deleteRow = (id) => {
        const updated = testCases.filter(item => item.id !== id);

        if (updated.length === 0) {
            setTestCases([
                {
                    id: Date.now(),
                    testCaseId: "",
                    name: "",
                    cweId: "",
                    description: ""
                }
            ]);
            return;
        }

        setTestCases(updated);
    };

    return (
        <SectionCard
            title="List of Test Cases"
            onAdd={addRow}
            addLabel="Add Test Case"
        >
            <p className="text-muted mb-3">
                Below is the list of test cases covered as part of this assessment.
            </p>

            <DynamicTable
                columns={[
                    "S.No",
                    "Test Case ID",
                    "Test Case Name",
                    "CWE ID",
                    "Test Case Description",
                    "Action"
                ]}
                data={testCases}
                renderRow={(item, index) => (
                    <tr key={item.id}>
                        <td>{index + 1}</td>

                        <td>
                            <Form.Control
                                value={item.testCaseId}
                                placeholder="AST-01"
                                onChange={(e) =>
                                    handleChange(item.id, "testCaseId", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={item.name}
                                placeholder="Injection"
                                onChange={(e) =>
                                    handleChange(item.id, "name", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={item.cweId}
                                placeholder="CWE-89"
                                onChange={(e) =>
                                    handleChange(item.id, "cweId", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                value={item.description}
                                placeholder="Enter description..."
                                onChange={(e) =>
                                    handleChange(item.id, "description", e.target.value)
                                }
                            />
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

export default TestCasesSection;