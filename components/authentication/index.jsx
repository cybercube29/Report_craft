"use client";
import { Card, Col } from "react-bootstrap";
import LoginForm from "./LoginForm";
import OtpModal from "./OtpModal";
import Image from "next/image";
import { Auth } from "./Auth";

const LoginComponent = () => {
  const {
    loading,
    otpLoading,
    otpUsername,
    showOtpModal,
    setShowOtpModal,
    handleLogin,
    handleVerifyOtp,
    handleForgotRequestOtp,
    handleForgotVerifyOtp,
    handleResetPassword
  } = Auth();

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center position-relative"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, #1e1b4b, #0f172a 60%, #020617)",
        color: "#e2e8f0",
        overflow: "hidden",
      }}
    >
      {/* Soft overlay glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(120deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))",
          zIndex: 0,
        }}
      />

      {/* Left Section */}
      <Col
        lg={6}
        className="d-none d-lg-flex flex-column align-items-start justify-content-center ps-5"
        style={{ zIndex: 1 }}
      >
        <h1
          className="display-5 fw-bold mb-3 text-light opacity-75"
        >
          Welcome to Report Craft
        </h1>

        <p className="fs-5 text-light opacity-75 mb-4">
          Smart Report Automation & Compliance Intelligence Platform.
        </p>

        <Image
          src="/login-cover.png"
          alt="Login Illustration"
          width={320}
          height={260}
          priority
          unoptimized
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          style={{
            borderRadius: "20px",
            opacity: 0.9,
          }}
        />
      </Col>

      {/* Right Section */}
      <Col lg={5} md={8} sm={10} xs={11} style={{ zIndex: 1 }}>
        <Card
          className="border-0 shadow-lg"
          style={{
            background: "linear-gradient(145deg, #0f172a, #1e1b4b)",
            backdropFilter: "blur(18px)",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Card.Body className="p-5">
            <div className="text-center mb-4">
              <Image
                src="/reporting-tool-logo.png"
                alt="Reporting Tool Logo"
                width={200}
                height={100}
                priority
                unoptimized
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                style={{ opacity: 0.9 }}
              />
              <h4 className="fw-semibold mt-3 text-light">
                Sign In
              </h4>
            </div>

            <LoginForm
              onLogin={handleLogin}
              onForgotRequestOtp={handleForgotRequestOtp}   // ✅ FIX
              onForgotVerifyOtp={handleForgotVerifyOtp}     // ✅ FIX
              onResetPassword={handleResetPassword}         // ✅ FIX
            />

            <OtpModal
              show={showOtpModal}
              onClose={() => setShowOtpModal(false)}
              username={otpUsername}
              onVerify={handleVerifyOtp}
              loading={otpLoading}
            />
          </Card.Body>
        </Card>

        <div className="text-center mt-4 small text-secondary">
          © {new Date().getFullYear()} CyberCube Services
        </div>
      </Col>
    </div>
  );

};

export default LoginComponent;
