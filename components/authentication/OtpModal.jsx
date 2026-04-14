"use client";
import { Modal, Button, Form, Alert } from "react-bootstrap";
import { useState } from "react";

const OtpModal = ({ show, onClose, username, onVerify, loading }) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleVerify = () => {
    if (!otp) {
      setError("Please enter OTP.");
      return;
    }

    setError("");
    onVerify(otp); // ✅ API call
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Enter OTP</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>OTP sent to <strong>{username}</strong></p>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form.Control
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="primary" onClick={handleVerify} disabled={loading}>
          {loading ? "Verifying..." : "Verify OTP"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default OtpModal;