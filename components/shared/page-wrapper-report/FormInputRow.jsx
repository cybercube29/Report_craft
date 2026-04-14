"use client";
import { Form } from "react-bootstrap";

const FormInputRow = ({
    label,
    value,
    onChange,
    type = "text"
}) => {
    return (
        <tr>
            <td className="fw-bold bg-light" style={{ width: "30%" }}>
                {label}
            </td>
            <td>
                <Form.Control
                    type={type}
                    value={value}
                    onChange={onChange}
                />
            </td>
        </tr>
    );
};

export default FormInputRow;