"use client";

import { Form, Button } from "react-bootstrap";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";
import DynamicTable from "@/components/shared/page-wrapper-report/DynamicTable";

const ToolsUsedSection = ({
    toolsUsed,
    setToolsUsed
}) => {

    const handleChange = (id, field, value) => {
        const updated = toolsUsed.map(tool =>
            tool.id === id ? { ...tool, [field]: value } : tool
        );

        setToolsUsed(updated);
    };

    const addRow = () => {
        setToolsUsed([
            ...toolsUsed,
            {
                id: Date.now(),
                toolName: "",
                version: "",
                licensed: ""
            }
        ]);
    };

    const deleteRow = (id) => {
        const updated = toolsUsed.filter(
            tool => tool.id !== id
        );

        if (updated.length === 0) {
            setToolsUsed([
                {
                    id: Date.now(),
                    toolName: "",
                    version: "",
                    licensed: ""
                }
            ]);
            return;
        }

        setToolsUsed(updated);
    };

    return (
        <SectionCard
            title="Tools / Software Used"
            onAdd={addRow}
            addLabel="Add Tool"
        >
            <p className="fs-5 fw-semibold mt-3 mb-4">
                Details of the tools used during our scanning:
            </p>

            <DynamicTable
                columns={[
                    "S.No",
                    "Tool / Software Name",
                    "Version",
                    "Open Source / Licensed",
                    "Action"
                ]}
                data={toolsUsed}
                renderRow={(tool, index) => (
                    <tr key={tool.id}>
                        <td>{index + 1}</td>

                        <td>
                            <Form.Control
                                value={tool.toolName || ""}
                                placeholder="Enter Tool Name"
                                onChange={(e) =>
                                    handleChange(tool.id, "toolName", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={tool.version}
                                placeholder="v1.0"
                                onChange={(e) =>
                                    handleChange(tool.id, "version", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={tool.licensed}
                                onChange={(e) =>
                                    handleChange(tool.id, "licensed", e.target.value)
                                }
                            >
                            </Form.Control>
                        </td>

                        <td>
                            <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => deleteRow(tool.id)}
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

export default ToolsUsedSection;