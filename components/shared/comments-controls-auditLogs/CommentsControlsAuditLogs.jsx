"use client";

import { Card, Nav, Tab } from "react-bootstrap";
import CommentsTabpanel from "./CommentsTabpanel";
import ControlsTabpanel from "./ControlsTabpanel";
import AuditLogsTabpanel from "./AuditLogsTabpanel";

const CommentsControlsAuditLogs = ({evidenceIdForMappedCCF}) => {
  const navTabItems = [
    { key: "control", title: "Controls" },
    { key: "comment", title: "Comments" },
    { key: "auditlog", title: "Audit Log" },
  ];

  return (
    <>
      <Card className="custom-card">
        <Tab.Container defaultActiveKey="control">
          <div className="card-header justify-content-between">
            <Nav
              className="nav nav-tabs tab-style-8 scaleX profile-settings-tab"
              id="myTab4"
              role="tablist"
            >
              {navTabItems.map((item, index) => (
                <Nav.Item className="flex-fill" role="presentation" key={index}>
                  <Nav.Link
                    eventKey={item?.key}
                    className="bg-primary-transparent px-3"
                    data-bs-toggle="tab"
                    type="button"
                    role="tab"
                    aria-selected="true"
                  >
                    {item?.title}
                  </Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </div>
          <Tab.Content className="card-body">
            <Tab.Pane
              eventKey="control"
              className="overflow-hidden p-0 border-0"
              role="tabpanel"
              tabIndex={0}
            >
              <ControlsTabpanel 
              evidenceIdForMappedCCF={evidenceIdForMappedCCF}
              />
            </Tab.Pane>
            <Tab.Pane
              eventKey="comment"
              className="overflow-hidden p-0 border-0"
              role="tabpanel"
              tabIndex={0}
            >
              <CommentsTabpanel />
            </Tab.Pane>
            <Tab.Pane
              eventKey="auditlog"
              className="overflow-hidden p-0 border-0"
              role="tabpanel"
              tabIndex={0}
            >
              <AuditLogsTabpanel />
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      </Card>
    </>
  );
};

export default CommentsControlsAuditLogs;
