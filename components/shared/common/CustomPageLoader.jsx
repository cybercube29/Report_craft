"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const dots = [0, 1, 2];

const CustomPageLoader = ({
  messages = [
    "Initializing Xzlenz modules…",
    "Loading Control Library…",
    "Fetching Framework mappings…",
    "Syncing Risk Registers…",
    "Preparing Evidence & Audit Hub…",
  ],
  title = "Loading in progress…",
  subTitle = "Automate Compliance, Simplify Success",
  fullscreen = true,
  isLoading = true,
}) => {
  const [activeMessageIndex, setActiveMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMessageIndex((p) => (p + 1) % messages.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [messages]);

  useEffect(() => {
    let interval;

    if (isLoading) {
      setProgress(0);

      interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 99) return 99; 
          return p + Math.random() * 4 + 1;
        });
      }, 300);
    } else {
      setProgress(100);

      const timeout = setTimeout(() => {
        setHide(true);
      }, 400);

      return () => clearTimeout(timeout);
    }

    return () => clearInterval(interval);
  }, [isLoading]);

  const primary = "#4F46E5";
  const grey = "#4B5563";

  if (hide) return null; 

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        animate={{ opacity: isLoading ? 1 : 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          position: fullscreen ? "fixed" : "relative",
          inset: fullscreen ? 0 : undefined,
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(135deg, #F8F9FC 0%, #EEF1FF 40%, #FFFFFF 100%)",
          backdropFilter: "blur(8px)",
          overflow: "hidden",
          zIndex: 99999,
        }}
      >
        <img
          src="/xzlenz-logo-removebg.png"
          alt="XZLENZ Background Logo"
          style={{
            position: "absolute",
            width: "480px",
            opacity: 0.06,
            filter: "blur(4px)",
            userSelect: "none",
            pointerEvents: "none",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            width: "100%",
            maxWidth: 420,
            textAlign: "center",
            padding: "0 22px",
          }}
        >
          <img
            src="/xzlenz-logo-removebg.png"
            alt="XZLENZ"
            style={{
              height: 46,
              objectFit: "contain",
              margin: "0 auto 14px auto",
              opacity: 0.9,
            }}
          />

          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#111827",
              marginBottom: 6,
            }}
          >
            {title}
          </div>

          <div
            style={{
              fontSize: 13,
              color: grey,
              marginBottom: 16,
            }}
          >
            {subTitle}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              marginBottom: 14,
            }}
          >
            {dots.map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: primary,
                }}
              />
            ))}
          </div>

          <div
            style={{
              minHeight: 26,
              fontSize: 14,
              fontWeight: 500,
              color: grey,
              marginBottom: 20,
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMessageIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28 }}
              >
                {messages[activeMessageIndex]}
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 6,
            }}
          >
            {/* <span
              style={{
                fontWeight: 700,
                background: "linear-gradient(90deg, #4F46E5, #818CF8)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              {Math.round(progress)}%
            </span> */}

            {/* <span
              style={{
                fontSize: 12,
                background: "linear-gradient(90deg, #6B7280, #374151)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Loading...
            </span> */}
          </div>

          <div
            style={{
              height: 8,
              background: "#E5E7F5",
              borderRadius: 999,
              border: "1px solid rgba(148,163,184,0.8)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
              style={{
                height: "100%",
                borderRadius: 999,
                background: "linear-gradient(90deg, #4F46E5, #818CF8)",
                boxShadow: "0 0 10px rgba(99,102,241,0.5)",
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CustomPageLoader;