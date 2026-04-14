"use client";
import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
 
const NotificationSettings = () => {
  const [settings, setSettings] = useState({
    emailAlerts: true,
    criticalOnly: false,
    policyReminders: true,
    taskReminders: true,
  });
 
  const [msg, setMsg] = useState("");
 
  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("Notification settings updated");
  };
 
  return (
    <div>
      {msg && (
        <Alert variant="success" onClose={() => setMsg("")} dismissible>
          {msg}
        </Alert>
      )}
 
      <Form onSubmit={handleSubmit}>
        {/* Email Alerts */}
        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            label="Enable Email Alerts"
            checked={settings.emailAlerts}
            onChange={(e) =>
              setSettings({ ...settings, emailAlerts: e.target.checked })
            }
          />
        </Form.Group>
 
        {/* Critical Only */}
        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            label="Only Critical Alerts"
            checked={settings.criticalOnly}
            onChange={(e) =>
              setSettings({ ...settings, criticalOnly: e.target.checked })
            }
          />
        </Form.Group>
 
        {/* Policy Reminder */}
        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            label="Policy Review Reminders"
            checked={settings.policyReminders}
            onChange={(e) =>
              setSettings({ ...settings, policyReminders: e.target.checked })
            }
          />
        </Form.Group>
 
        {/* Task Reminder */}
        <Form.Group className="mb-3">
          <Form.Check
            type="switch"
            label="Task Deadline Reminders"
            checked={settings.taskReminders}
            onChange={(e) =>
              setSettings({ ...settings, taskReminders: e.target.checked })
            }
          />
        </Form.Group>
 
        <Button variant="primary" type="submit">
          Save Settings
        </Button>
      </Form>
    </div>
  );
};
 
export default NotificationSettings;
 
 