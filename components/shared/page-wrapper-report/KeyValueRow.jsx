"use client";
import { Form } from "react-bootstrap";

const KeyValueRow = ({ label, value, name, onChange, type = "text" }) => {
    return (
        <tr>
            <td className="fw-bold bg-light" style={{ width: "30%" }}>
                {label}
            </td>
            <td>
                <Form.Control
                    type={type}
                    name={name}
                    value={value}
                    onChange={(e) => onChange(name, e.target.value)}
                />
            </td>
        </tr>
    );
};

export default KeyValueRow;