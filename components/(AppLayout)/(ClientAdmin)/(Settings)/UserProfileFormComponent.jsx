"use client";
import React, { useState } from "react";
import { Form, Button, Alert, Card, Row, Col } from "react-bootstrap";
 
const UserProfileFormComponent = () => {
    const [user, setUser] = useState({
        name: "Ashutosh Sharma",
        email: "ashutosh.sharma@xcube.com",
        avatarUrl: "https://avatars.dicebear.com/api/initials/AS.svg",
        contactNumber: "8279814523",
    });
 
    const [avatarFile, setAvatarFile] = useState(null);
    const [msg, setMsg] = useState("");
 
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!user.name.trim()) return setMsg("Name is required.");
        if (!user.email.trim()) return setMsg("Email is required.");
        setMsg("Profile updated successfully.");
    };
 
    const onFileChange = (e) => {
        const f = e.target.files[0];
        if (!f) return;
        setAvatarFile(f);
        setUser({ ...user, avatarUrl: URL.createObjectURL(f) });
    };
 
    return (
        <>
            <Row className="g-3">
                <Col lg={12}>
                    {msg && (
                        <Alert variant="success" onClose={() => setMsg("")} dismissible>
                            {msg}
                        </Alert>
                    )}
 
                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col lg={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter name"
                                        value={user.name}
                                        onChange={(e) => setUser({ ...user, name: e.target.value })}
                                    />
                                </Form.Group>
                            </Col>
 
                            <Col lg={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email ID</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="email@example.com"
                                        value={user.email}
                                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                                    />
                                </Form.Group>
                            </Col>
 
                            <Col lg={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Contact Number</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="Enter contact number"
                                        value={user.contactNumber}
                                        onChange={(e) => setUser({ ...user, contactNumber: e.target.value })}
                                    />
                                </Form.Group>
                            </Col>
 
                            <Col lg={12}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Avatar</Form.Label>
                                    <div className="d-flex align-items-center gap-3 mb-2">
                                        {user.avatarUrl ? (
                                            <img
                                                src={user.avatarUrl}
                                                width={60}
                                                height={60}
                                                style={{ borderRadius: "8px", objectFit: "cover" }}
                                            />
                                        ) : (
                                            <div
                                                style={{
                                                    width: "60px",
                                                    height: "60px",
                                                    background: "#e5e5e5",
                                                    borderRadius: "8px",
                                                }}
                                            />
                                        )}
 
                                        <Form.Control type="file" accept="image/*" onChange={onFileChange} />
                                    </div>
                                </Form.Group>
                            </Col>
                        </Row>
 
                        <Button variant="primary" type="submit">
                            Update Profile
                        </Button>
                    </Form>
                </Col>
            </Row>
 
        </>
    );
};
 
export default UserProfileFormComponent;
 
 