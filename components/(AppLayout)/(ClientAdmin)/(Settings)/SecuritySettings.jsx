"use client";
import React, { useState } from "react";
import { Form, Button, Alert, Table, Badge } from "react-bootstrap";
 
const SecuritySettings = () => {
  const [settings, setSettings] = useState({
    suspiciousLoginAlert: true,
  });
 
  const [msg, setMsg] = useState("");
 
  const devices = [
    {
      id: 1,
      device: "Chrome on Windows",
      location: "Delhi, India",
      ip: "103.22.45.12",
      lastActive: "Today, 10:22 AM",
      status: "active",
    },
    {
      id: 2,
      device: "Safari on iPhone",
      location: "Mumbai, India",
      ip: "182.19.33.45",
      lastActive: "Yesterday, 7:10 PM",
      status: "active",
    },
    {
      id: 3,
      device: "Firefox on Linux",
      location: "Noida, India",
      ip: "152.22.11.09",
      lastActive: "3 days ago",
      status: "inactive",
    },
  ];
 
  // Static Login History (last 5 sessions)
  const loginHistory = [
    {
      id: 1,
      date: "Dec 01, 2025",
      time: "10:12 AM",
      location: "Delhi, India",
      ip: "103.22.45.12",
      status: "Success",
    },
    {
      id: 2,
      date: "Nov 30, 2025",
      time: "08:44 PM",
      location: "Delhi, India",
      ip: "103.22.45.12",
      status: "Success",
    },
    {
      id: 3,
      date: "Nov 30, 2025",
      time: "01:22 PM",
      location: "Unknown",
      ip: "44.21.89.13",
      status: "Failed",
    },
    {
      id: 4,
      date: "Nov 29, 2025",
      time: "09:17 AM",
      location: "Mumbai, India",
      ip: "182.19.33.45",
      status: "Success",
    },
    {
      id: 5,
      date: "Nov 28, 2025",
      time: "11:01 AM",
      location: "Pune, India",
      ip: "110.77.22.12",
      status: "Success",
    },
  ];
 
  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("Security settings updated");
  };
 
  return (
    <div>
      {msg && (
        <Alert variant="success" onClose={() => setMsg("")} dismissible>
          {msg}
        </Alert>
      )}
 
      <Form onSubmit={handleSubmit} className="mb-4">
        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            label="Enable Suspicious Login Notification"
            checked={settings.suspiciousLoginAlert}
            onChange={(e) =>
              setSettings({
                ...settings,
                suspiciousLoginAlert: e.target.checked,
              })
            }
          />
        </Form.Group>
 
        <Button variant="primary" type="submit">
          Save Security Settings
        </Button>
      </Form>
 
      <h6 className="mb-3">Device Activity</h6>
      <Table bordered hover responsive size="sm">
        <thead>
          <tr>
            <th>Device</th>
            <th>Location</th>
            <th>IP</th>
            <th>Last Active</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((d) => (
            <tr key={d.id}>
              <td>{d.device}</td>
              <td>{d.location}</td>
              <td>{d.ip}</td>
              <td>{d.lastActive}</td>
              <td>
                <Badge
                  bg={d.status === "active" ? "success" : "secondary"}
                  className="fs-10 py-1 px-2"
                >
                  {d.status}
                </Badge>
 
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
 
      {/* Login History */}
      <h6 className="mt-4 mb-3">Login History (Last 5 Sessions)</h6>
      <Table bordered hover responsive size="sm">
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Location</th>
            <th>IP</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {loginHistory.map((l) => (
            <tr key={l.id}>
              <td>{l.date}</td>
              <td>{l.time}</td>
              <td>{l.location}</td>
              <td>{l.ip}</td>
              <td>
                <Badge bg={l.status === "Success" ? "success" : "danger"} className="fs-10 py-1 px-2">
                  {l.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};
 
export default SecuritySettings;
 
 
 