"use client";
import CustomCardWrapper from "@/components/shared/wrappers/CustomCardWrapper";
import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import { useState } from "react";
import { Col, Nav, Row, Tab } from "react-bootstrap";
import UserProfileFormComponent from "./UserProfileFormComponent";
import PasswordFormComponent from "./PasswordFormComponent";
import NotificationSettings from "./NotificationSettings";
import SecuritySettings from "./SecuritySettings";

const SettingComponent = () => {
  const [activeKey, setActiveKey] = useState("overview");

  return (
    <>
      <Pageheader
        title="Dashboard"
        currentpage="Setting"
        activepage="Setting"
      />
      <Tab.Container activeKey={activeKey}>
        <Nav className="nav-tabs mb-3 tab-style-6" role="tablist">
          <Nav.Item>
            <Nav.Link
              eventKey="overview"
              onClick={() => setActiveKey("overview")}
            >
              <i className="ri-gift-line me-1 align-middle d-inline-block"></i>
              User Management
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link
              eventKey="password"
              onClick={() => setActiveKey("password")}
            >
              <i className="ri-bill-line me-1 align-middle d-inline-block"></i>
              Password Management
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link
              eventKey="notification"
              onClick={() => setActiveKey("notification")}
            >
              <i className="ri-bill-line me-1 align-middle d-inline-block"></i>
              Notification Settings
            </Nav.Link>
          </Nav.Item>

          <Nav.Item>
            <Nav.Link
              eventKey="dataExport"
              onClick={() => setActiveKey("dataExport")}
            >
              <i className="ri-bill-line me-1 align-middle d-inline-block"></i>
              Security Settings
            </Nav.Link>
          </Nav.Item>
        </Nav>

        <Tab.Content id="myTabContent2">
          <Tab.Pane eventKey="overview" className="overflow-hidden border-0">
            <Row>
              <Col lg={8}>
                <CustomCardWrapper title={"Profile Update"}>
                  <UserProfileFormComponent />
                </CustomCardWrapper>
              </Col>
            </Row>
          </Tab.Pane>

          <Tab.Pane eventKey="password" className="overflow-hidden border-0">
            <Row>
              <Col lg={6}>
                <CustomCardWrapper title={"Update Password"}>
                  <PasswordFormComponent />
                </CustomCardWrapper>
              </Col>
            </Row>
          </Tab.Pane>

          <Tab.Pane
            eventKey="notification"
            className="overflow-hidden border-0"
          >
            <Row>
              <Col lg={4}>
                <CustomCardWrapper title={"Update Notification setting"}>
                  <NotificationSettings />
                </CustomCardWrapper>
              </Col>
            </Row>
          </Tab.Pane>

          <Tab.Pane eventKey="dataExport" className="overflow-hidden border-0">
            <Row>
              <Col xs={12} lg={12}>
                <CustomCardWrapper title={"Security Settings"}>
                  <SecuritySettings />
                </CustomCardWrapper>
              </Col>
            </Row>
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </>
  );
};

export default SettingComponent;
