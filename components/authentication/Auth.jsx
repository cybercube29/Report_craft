"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Cookies from "js-cookie";

import {
  LoginUserAPI,
  VerifyOtpAPI,
  RequestForgotOtpAPI,
  VerifyForgotOtpAPI,
  ResetPasswordAPI
} from "@/service/api";

export const Auth = () => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpUsername, setOtpUsername] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);

  const [forgotUsername, setForgotUsername] = useState("");

  // ================= LOGIN =================
  const handleLogin = async ({ username, password, rememberMe }) => {
    toast.dismiss();
    setLoading(true);
    try {
      // Cookies.remove("token");
      console.log("🔐 Attempting login for user:", username);
      const res = await LoginUserAPI({ username, password, rememberMe });
      console.log("✅ Login API response:", res);

      if (res?.status === 200 || res?.status === 201) {
        setOtpUsername(username);
        setShowOtpModal(true);
        toast.success("OTP sent successfully");
      } else {
        toast.error(res?.data?.message || res?.data || "Login failed");
      }
    } catch (error) {
      console.error("❌ Login error:", error);
      toast.error(error?.message || "Network error while logging in.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (otp) => {
    toast.dismiss();
    setOtpLoading(true);
    try {
      const res = await VerifyOtpAPI({ username: otpUsername, otp });
      // console.log("otp res: ", res)
      if (res?.status === 200 || res?.status === 201) {
        // Cookies.set("token", res?.data?.jwtToken);
        // toast.success("Login successful.");
        // setShowOtpModal(false);
        // router.replace("/");
        Cookies.set("token", res?.data?.jwtToken, {
          path: "/",
          expires: 1,
        });

        console.log("🔥 SAVED TOKEN:", Cookies.get("token"));
        toast.success("Login successful.");
        setShowOtpModal(false);

        // ⏳ small delay
        setTimeout(() => {
          router.replace("/");
        }, 200);
        return true;
      } else {
        toast.error("Invalid OTP.");
        return false;
      }
    } catch {
      toast.error("Network error while verifying OTP.");
      return false;
    } finally {
      setOtpLoading(false);
    }
  };

  // ================= FORGOT PASSWORD =================

  const handleForgotRequestOtp = async (username) => {
    toast.dismiss();
    setLoading(true);

    try {
      const res = await RequestForgotOtpAPI({ username });

      if (res?.status === 200 || res?.status === 201) {
        setForgotUsername(username);
        toast.success("OTP sent");
        return true; // ✅ IMPORTANT
      } else {
        toast.error("Failed to send OTP");
        return false;
      }
    } catch {
      toast.error("Error sending OTP");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleForgotVerifyOtp = async (otp) => {
    toast.dismiss();
    setOtpLoading(true);

    try {
      const res = await VerifyForgotOtpAPI({
        username: forgotUsername,
        otp,
      });

      if (res?.status === 200 || res?.status === 201) {
        toast.success("OTP verified");
        return true; // ✅ IMPORTANT
      } else {
        toast.error("Invalid OTP");
        return false;
      }
    } catch {
      toast.error("Error verifying OTP");
      return false;
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResetPassword = async (newPassword, confirmPassword) => {
    toast.dismiss();
    setLoading(true);

    try {
      const res = await ResetPasswordAPI({
        username: forgotUsername,
        newPassword,
        confirmPassword,
      });

      if (res?.status === 200 || res?.status === 201) {
        toast.success("Password reset successful");
        return true; // ✅ IMPORTANT
      } else {
        toast.error("Reset failed");
        return false;
      }
    } catch {
      toast.error("Error resetting password");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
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
  };
};