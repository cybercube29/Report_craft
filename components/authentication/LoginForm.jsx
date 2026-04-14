"use client";
import { useState } from "react";
import { Button, Form, Alert } from "react-bootstrap";
import Link from "next/link";

const LoginForm = ({
  onLogin,
  onForgotRequestOtp,
  onForgotVerifyOtp,
  onResetPassword,
}) => {
  const [step, setStep] = useState(0);

  // 🔐 login
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // 🔁 forgot password
  const [forgotUsername, setForgotUsername] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");

  // ================= LOGIN =================
  const handleSubmit = () => {
    if (!username || !password) {
      setError("Please enter username and password.");
      return;
    }

    setError("");
    onLogin({ username, password, rememberMe });
  };

  // ================= STYLES =================
  const inputStyle = {
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#fff",
    borderRadius: "8px",
    padding: "10px 12px",
  };

  const buttonStyle = {
    padding: "10px 15px",
    borderRadius: "8px",
    background: "#0182cf",
    border: "none",
    fontWeight: "600",
    fontSize: "1.1rem",
  };

  return (
    <>
      {error && (
        <Alert
          variant="danger"
          style={{
            background: "rgba(255, 0, 0, 0.1)",
            border: "1px solid rgba(255, 0, 0, 0.3)",
            color: "#ff7b7b",
          }}
        >
          {error}
        </Alert>
      )}

      {/* ================= LOGIN ================= */}
      {step === 0 && (
        <>
          <Form.Group className="mb-3">
            <Form.Label className="text-light">
              Username <sup className="text-danger">*</sup>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={inputStyle}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="text-light">
              Password <sup className="text-danger">*</sup>
            </Form.Label>

            <div className="position-relative">
              <Form.Control
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={inputStyle}
              />

              <Link
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setShowPassword(!showPassword);
                }}
                className="position-absolute end-0 top-50 translate-middle-y me-3 text-info"
              >
                👁
              </Link>
            </div>

            <div className="text-end mt-2">
              <Link
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setError("");
                  setStep(1);
                }}
                className="text-info small"
              >
                Forgot Password?
              </Link>
            </div>
          </Form.Group>

          <Form.Check
            type="checkbox"
            label={
              <span style={{ color: "#9ba1a6" }}>
                Remember password?
              </span>
            }
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />

          <div className="d-grid mt-4">
            <Button onClick={handleSubmit} style={buttonStyle}>
              Login
            </Button>
          </div>
        </>
      )}

      {/* ================= STEP 1: REQUEST OTP ================= */}
      {step === 1 && (
        <>
          <h5 className="text-light mb-3">Forgot Password</h5>

          <Form.Control
            placeholder="Enter username"
            value={forgotUsername}
            onChange={(e) => setForgotUsername(e.target.value)}
            style={inputStyle}
          />

          <div className="d-grid mt-3">
            <Button
              style={buttonStyle}
              onClick={async () => {
                if (!forgotUsername) {
                  setError("Username required");
                  return;
                }

                setError("");
                const success = await onForgotRequestOtp(forgotUsername);
                if (success) setStep(2);
              }}
            >
              Send OTP
            </Button>
          </div>
        </>
      )}

      {/* ================= STEP 2: VERIFY OTP ================= */}
      {step === 2 && (
        <>
          <h5 className="text-light mb-3">Verify OTP</h5>

          <Form.Control
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={inputStyle}
          />

          <div className="d-grid mt-3">
            <Button
              style={buttonStyle}
              onClick={async () => {
                if (!otp) {
                  setError("OTP required");
                  return;
                }

                setError("");
                const success = await onForgotVerifyOtp(otp);
                if (success) setStep(3);
              }}
            >
              Verify OTP
            </Button>
          </div>
        </>
      )}

      {/* ================= STEP 3: RESET PASSWORD ================= */}
      {step === 3 && (
        <>
          <h5 className="text-light mb-3">Reset Password</h5>

          <Form.Control
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={inputStyle}
            className="mb-2"
          />

          <Form.Control
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={inputStyle}
          />

          <div className="d-grid mt-3">
            <Button
              style={buttonStyle}
              onClick={async () => {
                if (!newPassword || !confirmPassword) {
                  setError("Fill all fields");
                  return;
                }

                if (newPassword !== confirmPassword) {
                  setError("Passwords do not match");
                  return;
                }

                setError("");
                const success = await onResetPassword(
                  newPassword,
                  confirmPassword
                );

                if (success) setStep(0);
              }}
            >
              Reset Password
            </Button>
          </div>
        </>
      )}
      {step !== 0 && (
        <div className="text-center mt-3">
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setStep(0);
            }}
            className="text-info small"
          >
            ← Back to Login
          </Link>
        </div>
      )}
    </>
  );
};

export default LoginForm;