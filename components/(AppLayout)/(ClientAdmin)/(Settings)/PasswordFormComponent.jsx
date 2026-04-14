"use client";
import React, { useState } from "react";
import { Form, Button, Alert, Row, Col, Card } from "react-bootstrap";
 
const PasswordFormComponent = () => {
    const [values, setValues] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [msg, setMsg] = useState({ type: "", text: "" });
 
    const validate = () => {
        if (!values.currentPassword) return "Current password is required.";
        if (!values.newPassword) return "New password is required.";
        if (values.newPassword !== values.confirmPassword) return "New password and confirm do not match.";
        return "";
    };
 
    const onSubmit = async (e) => {
        e.preventDefault();
        setMsg({ type: "", text: "" });
        const err = validate();
        if (err) {
            setMsg({ type: "danger", text: err });
            return;
        }
 
        try {
            setSubmitting(true);
            setMsg({ type: "success", text: "Password changed successfully." });
            setValues({ currentPassword: "", newPassword: "", confirmPassword: "" });
        } catch (err) {
            console.error(err);
            setMsg({ type: "danger", text: err.message || "Error changing password." });
        } finally {
            setSubmitting(false);
        }
    };
 
    return (
        <div className="password-form">
            {msg.text && <Alert variant={msg.type} onClose={() => setMsg({ type: "", text: "" })} dismissible>{msg.text}</Alert>}
 
            <Form onSubmit={onSubmit}>
                <Form.Group className="mb-3" controlId="currentPassword">
                    <Form.Label>Current Password</Form.Label>
                    <Form.Control
                        type="password"
                        value={values.currentPassword}
                        onChange={(e) => setValues({ ...values, currentPassword: e.target.value })}
                        placeholder="Enter current password"
                    />
                </Form.Group>
 
                <Form.Group className="mb-3" controlId="newPassword">
                    <Form.Label>New Password</Form.Label>
                    <Form.Control
                        type="password"
                        value={values.newPassword}
                        onChange={(e) => setValues({ ...values, newPassword: e.target.value })}
                        placeholder="Enter new password"
                    />
                    <small className="text-muted">Use uppercase, lowercase, numbers & special char for strength.</small>
                </Form.Group>
 
                <Form.Group className="mb-3" controlId="confirmPassword">
                    <Form.Label>Confirm New Password</Form.Label>
                    <Form.Control
                        type="password"
                        value={values.confirmPassword}
                        onChange={(e) => setValues({ ...values, confirmPassword: e.target.value })}
                        placeholder="Confirm new password"
                    />
                </Form.Group>
 
                <div className="d-flex gap-2">
                    <Button variant="primary" type="submit" disabled={submitting}>
                        {submitting ? "Updating..." : "Update Password"}
                    </Button>
                </div>
            </Form>
        </div>
    );
};
 
export default PasswordFormComponent;
 
 