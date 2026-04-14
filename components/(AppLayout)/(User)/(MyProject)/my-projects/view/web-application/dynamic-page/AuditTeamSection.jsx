"use client";

import { Form, Button } from "react-bootstrap";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";
import DynamicTable from "@/components/shared/page-wrapper-report/DynamicTable";

const AuditTeamSection = ({ auditTeam, setAuditTeam }) => {

    // 🔹 Update Member
    const handleChange = (id, field, value) => {
        setAuditTeam(prev =>
            prev.map(member =>
                member.id === id ? { ...member, [field]: value } : member
            )
        );
    };

    // 🔹 Add Member
    const addMember = () => {
        setAuditTeam(prev => [
            ...prev,
            {
                id: Date.now(),
                name: "",
                designation: "",
                email: "",
                qualification: "",
                certListed: ""
            }
        ]);
    };

    // 🔹 Delete Member
    const deleteMember = (id) => {
        const updated = auditTeam.filter(member => member.id !== id);

        if (updated.length === 0) {
            setAuditTeam([
                {
                    id: Date.now(),
                    name: "",
                    designation: "",
                    email: "",
                    qualification: "",
                    certListed: ""
                }
            ]);
            return;
        }

        setAuditTeam(updated);
    };

    return (
        <SectionCard
            title="Details of the Auditing Team"
            onAdd={addMember}
            addLabel="Add Member"
        >
            <DynamicTable
                columns={[
                    "S.No",
                    "Name",
                    "Designation",
                    "Email",
                    "Qualification",
                    "CERT-In Listed",
                    "Action"
                ]}
                data={auditTeam}
                renderRow={(member, index) => (
                    <tr key={member.id}>
                        <td>{index + 1}</td>

                        <td>
                            <Form.Control
                                value={member.name || ""}
                                placeholder="Enter Name"
                                onChange={(e) =>
                                    handleChange(member.id, "name", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={member.designation || ""}
                                placeholder="Enter Designation"
                                onChange={(e) =>
                                    handleChange(member.id, "designation", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                type="email"
                                value={member.email || ""}
                                placeholder="Enter Email"
                                onChange={(e) =>
                                    handleChange(member.id, "email", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Control
                                value={member.qualification || ""}
                                placeholder="Enter Qualification"
                                onChange={(e) =>
                                    handleChange(member.id, "qualification", e.target.value)
                                }
                            />
                        </td>

                        <td>
                            <Form.Select
                                value={member.certListed || ""}
                                onChange={(e) =>
                                    handleChange(member.id, "certListed", e.target.value)
                                }
                            >
                                <option value="">Select</option>
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </Form.Select>
                        </td>

                        <td>
                            <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => deleteMember(member.id)}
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

export default AuditTeamSection;