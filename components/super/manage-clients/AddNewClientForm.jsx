import Backaction from "@/shared/layouts-components/back-action/backaction";
import { useState } from "react";
import { Card } from "react-bootstrap";
import ClientForm from "./ClientForm";
import FormActions from "./FormActions";
import UserForm from "./UserForm";

export default function AddNewClientForm({ toggleAaddNewClient }) {
    const initialFormState = {
        client: {
            companyName: "",
            email: "",
            contactNumber: "",
            companyUrl: ""
        },
        user: {
            firstName: "",
            lastName: "",
            designation: "",
            email: "",
            contactNumber: "",
            password: "",
            roles: []
        }
    };

    const [formData, setFormData] = useState(initialFormState);

    const roleOptions = [
        { value: "CLIENT_CEO", label: "Client CEO" },
        { value: "CLIENT_ADMIN", label: "Client Admin" },
        { value: "CLIENT_PROJECT_MANAGER", label: "Client Project Manager" },
        { value: "CLIENT_USER", label: "Client User" },
        { value: "CLIENT_AUDITOR", label: "Client Auditor" },
        { value: "CLIENT_USER_READ_ONLY", label: "Client User Read Only" },
        { value: "CLIENT_AUDITOR_READ_ONLY", label: "Client Auditor Read Only" },
        { value: "SUPER", label: "Super" },
        { value: "SUPER_USER", label: "Super User" }
    ];

    const handleChange = (section, field, value) => {
        setFormData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    const handleReset = () => {
        setFormData(initialFormState);
    };

    const handleSubmit = () => {
        console.log(formData);
    };

    return (
        <>
            <Backaction
                title="Xzlenz"
                currentpage="Manage Clients"
                activepage="Manage Clients"
                backHandler={toggleAaddNewClient}
            />

            <Card className="custom-card">
                <Card.Header>
                    <div className="card-title">Add New Client</div>
                </Card.Header>
                <Card.Body>
                    <ClientForm client={formData.client} onChange={handleChange} />
                </Card.Body>

                <Card.Header>
                    <div className="card-title">Add New User</div>
                </Card.Header>
                <Card.Body>
                    <UserForm user={formData.user} onChange={handleChange} roleOptions={roleOptions} />
                    <FormActions onReset={handleReset} onSubmit={handleSubmit} />
                </Card.Body>
            </Card>
        </>
    );
}
