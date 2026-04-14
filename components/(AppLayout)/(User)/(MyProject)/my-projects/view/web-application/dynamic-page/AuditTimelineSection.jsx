"use client";

import { Form, Button } from "react-bootstrap";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";
import DynamicTable from "@/components/shared/page-wrapper-report/DynamicTable";

const AuditTimelineSection = ({
    auditTimeline,
    setAuditTimeline
}) => {

    // 🔹 Update Row
    const handleChange = (id, field, value) => {
        setAuditTimeline(prev =>
            prev.map(item =>
                item.id === id ? { ...item, [field]: value } : item
            )
        );
    };

    // 🔹 Add Phase
    const addPhase = () => {
        setAuditTimeline(prev => [
            ...prev,
            {
                id: Date.now(),
                phase: "",
                timeLine: "",
            }
        ]);
    };

    // 🔹 Delete Phase
    const deletePhase = (id) => {
        const updated = auditTimeline.filter(item => item.id !== id);

        if (updated.length === 0) {
            setAuditTimeline([
                {
                    id: Date.now(),
                    phase: "",
                    timeLine: "",
                }
            ]);
            return;
        }

        setAuditTimeline(updated);
    };

    return (
        <SectionCard
            title="Audit Activities & Timelines"
            onAdd={addPhase}
            addLabel="Add Phase"
        >
            <DynamicTable
                columns={[
                    "S. No.",
                    "Audit Phase",
                    "Timeline",
                    "Action"
                ]}
                data={auditTimeline}
                renderRow={(item, index) => (
                    <tr key={item.id}>
                        <td>{index + 1}</td>

                        <td>
                            <Form.Control
                                value={item.phase}
                                placeholder="Enter Phase"
                                onChange={(e) =>
                                    handleChange(item.id, "phase", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <div className="d-flex gap-2">

                                {/* START DATE */}
                                <Form.Control
                                    type="date"
                                    value={item.timeLine?.start || ""}
                                    onChange={(e) =>
                                        handleChange(item.id, "timeLine", {
                                            ...item.timeLine,
                                            start: e.target.value,
                                            // 🔥 reset end if invalid
                                            end:
                                                item.timeLine?.end &&
                                                    e.target.value > item.timeLine.end
                                                    ? ""
                                                    : item.timeLine?.end
                                        })
                                    }
                                />

                                {/* END DATE */}
                                <Form.Control
                                    type="date"
                                    value={item.timeLine?.end || ""}
                                    min={item.timeLine?.start || ""} // 🔥 key validation
                                    onChange={(e) =>
                                        handleChange(item.id, "timeLine", {
                                            ...item.timeLine,
                                            end: e.target.value
                                        })
                                    }
                                />

                            </div>
                        </td>
                        <td>
                            <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => deletePhase(item.id)}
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

export default AuditTimelineSection; 