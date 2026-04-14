"use client";

import { Form, Button } from "react-bootstrap";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";
import DynamicTable from "@/components/shared/page-wrapper-report/DynamicTable";

const EngagementScopeSection = ({
    engagementScope,
    setEngagementScope
}) => {

    const applications = engagementScope.applications || [];

    const updateScope = (key, value) => {
        setEngagementScope(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const updateApplication = (id, field, value) => {
        const updated = applications.map(app =>
            app.id === id ? { ...app, [field]: value } : app
        );
        updateScope("applications", updated);
    };

    const getNextId = () =>
        applications.length
            ? Math.max(...applications.map(i => i.id)) + 1
            : 1;

    const addRow = () => {
        updateScope("applications", [
            ...applications,
            {
                id: getNextId(),
                name: "",
                url: "",
                version: ""
            }
        ]);
    };

    const deleteRow = (id) => {
        const filtered = applications.filter(app => app.id !== id);

        updateScope(
            "applications",
            filtered.length
                ? filtered
                : [
                    { id: 1, name: "", url: "", version: "" }
                ]
        );
    };

    return (
        <SectionCard
            title="Engagement Scope"
            onAdd={addRow}
            addLabel="Add Application"
        >

            {/* 🔹 Styled Intro Paragraph */}
            <p className="fs-5 fw-semibold mt-3 mb-4">
                As part of this assessment, Application Security Testing was
                carried out on the below mentioned in-scope URLs / Applications:
            </p>

            {/* 🔹 Styled Table */}
            <DynamicTable
                columns={[
                    "S.No",
                    "Application Name",
                    "URL",
                    "Version",
                    "Action"
                ]}
                headerClassName="text-white"
                headerStyle={{ backgroundColor: "#0f3d4c" }}
                data={applications}
                renderRow={(app, index) => (
                    <tr key={app.id}>
                        <td className="text-center">{index + 1}</td>

                        <td>
                            <Form.Control
                                value={app.name}
                                placeholder="Enter Application Name"
                                onChange={(e) =>
                                    updateApplication(app.id, "name", e.target.value)
                                }
                                className="border-0 shadow-none"
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={app.url}
                                placeholder="https://example.com"
                                onChange={(e) =>
                                    updateApplication(app.id, "url", e.target.value)
                                }
                                className="border-0 shadow-none"
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={app.version}
                                placeholder="v1.0"
                                onChange={(e) =>
                                    updateApplication(app.id, "version", e.target.value)
                                }
                                className="border-0 shadow-none"
                            />
                        </td>

                        <td className="text-center">
                            <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => deleteRow(app.id)}
                            >
                                Delete
                            </Button>
                        </td>
                    </tr>
                )}
            />

            {/* 🔹 Updated Date Styled Like Screenshot */}
            <div className="mt-4">
                <span className="fw-bold">
                    Date up to which the list has been updated:
                </span>{" "}
                <span className="text-muted">
                    {engagementScope.updatedDate || "N/A"}
                </span>
            </div>

            {/* Hidden date input for editing */}
            <Form.Group className="mt-2">
                <Form.Control
                    type="date"
                    value={engagementScope.updatedDate || ""}
                    onChange={(e) =>
                        updateScope("updatedDate", e.target.value)
                    }
                />
            </Form.Group>

        </SectionCard>
    );
};

export default EngagementScopeSection;