"use client";
import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";
import SpkTablescomponent from "@/shared/@spk-reusable-components/reusable-tables/tables-component";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";
import SpkTooltips from "@/shared/@spk-reusable-components/reusable-uielements/spk-tooltips";
import { getFrameworkPointDetails } from "@/shared/redux/clientSlices/frameworkPointDetails/thunk";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Accordion,
  Offcanvas,
  OverlayTrigger,
  Tooltip,
  Card,
  Spinner,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";

const ControlCanvas = ({ show, handler, pointId }) => {
  const params = useParams();
  const frameworkId = params?.id;

  const dispatch = useDispatch();

  const {
    isLoaded,
    isLoading,
    data: detailsData,
  } = useSelector((state) => state.FrameworkPointDetails);

  const frameworkPointDetails = detailsData?.data;

  useEffect(() => {
    if (pointId && frameworkId) {
      dispatch(getFrameworkPointDetails({ frameworkId, pointId }));
    }
  }, [dispatch, pointId, frameworkId]);

  // ------------------------------
  // FORMATTERS
  // ------------------------------
  const formatKey = (key) =>
    key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

  const handleView = (fileName) => alert("Viewing: " + fileName);
  const handleDownload = (fileName) => alert("Downloading: " + fileName);
  const handleDelete = (fileName) => alert("Deleting: " + fileName);

  // evidenceList state
  const [evidences, setEvidences] = useState([]);

  // update evidences when API loads
  useEffect(() => {
    if (frameworkPointDetails?.evidenceList) {
      setEvidences(frameworkPointDetails.evidenceList);
    }
  }, [frameworkPointDetails]);

  const handleStatusChange = (id, newStatus) =>
    setEvidences((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, status: newStatus } : ev))
    );

  // ------------------------------
  // UI RENDER
  // ------------------------------
  return (
    <Offcanvas
      show={show}
      onHide={handler}
      placement="end"
      className="offcanvas-end"
    >
      {isLoading ? (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: "100vh" }}
        >
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <>
          <Offcanvas.Header
            closeButton
            className="border-bottom border-block-end-dashed"
          >
            <h5 className="offcanvas-title">
              Requirement – {frameworkPointDetails?.controlNumber}
            </h5>
          </Offcanvas.Header>

          <Offcanvas.Body className="p-3">

            {/* ============================
                CONTROL DETAILS
            ================================ */}
            <div className="table-responsive">
              <SpkTablescomponent tableClass="text-nowrap">
                <tr>
                  <td><span className="fw-medium">Requirement Code :</span></td>
                  <td>{frameworkPointDetails?.controlNumber}</td>
                </tr>

                <tr>
                  <td><span className="fw-medium">Scope :</span></td>
                  <td>
                    <span
                      className={`fw-medium ${
                        frameworkPointDetails?.scope === "IN_SCOPE"
                          ? "text-success"
                          : "text-danger"
                      }`}
                    >
                      {frameworkPointDetails?.scope || "N/A"}
                    </span>
                  </td>
                </tr>

                <tr>
                  <td><span className="fw-medium">Assignees :</span></td>
                  <td>
                    <div className="avatar-list-stacked">
                      {frameworkPointDetails?.userAssignments?.map((user) => (
                        <SpkTooltips key={user.userId} placement="top" title={`${user.firstName} ${user.lastName}`}>
                          <span className="avatar avatar-sm avatar-rounded">
                            <img
                              src={"/assets/dummy-images/userdummy.jpg"} 
                              alt={user.firstName}
                            />
                          </span>
                        </SpkTooltips>
                      ))}
                    </div>
                  </td>
                </tr>
              </SpkTablescomponent>
            </div>

            {/* ============================
                DESCRIPTION
            ================================ */}
            <div className="mt-3 p-3 border rounded bg-light-subtle">
              <h6 className="fw-semibold text-dark mb-2">
                Requirement Description
              </h6>
              <p className="fs-13 text-dark mb-0">
                {frameworkPointDetails?.description}
              </p>
            </div>

            {/* ============================
                METADATA SECTION
            ================================ */}
            {frameworkPointDetails?.metadata && (
              <div className="mt-3">
                <Accordion defaultActiveKey="0" className="accordion accordion-customicon1">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <p className="fw-medium fs-15 mb-0">Other Information</p>
                    </Accordion.Header>

                    <Accordion.Body className="pb-0">
                      {Object.entries(frameworkPointDetails.metadata).map(
                        ([key, value], index) => (
                          <div key={key} className="mb-3">
                            <p className="fw-medium fs-13 mb-1 text-dark">
                              {index + 1}. {formatKey(key)}
                            </p>
                            <p className="fs-13 mb-0 text-dark">
                              {value || "—"}
                            </p>
                          </div>
                        )
                      )}
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            )}

            {/* ============================
                EVIDENCE SECTION
            ================================ */}
            <div className="mt-4" id="linked-evidences">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h6 className="fw-semibold mb-0">Evidences</h6>
              </div>

              <Accordion alwaysOpen className="accordion accordion-customicon1">
                {evidences?.map((ev, index) => (
                  <Accordion.Item
                    eventKey={index.toString()}
                    key={ev.id}
                    className="mb-2 border rounded-3 shadow-sm overflow-hidden"
                  >
                    <Accordion.Header>
                      <div className="w-100 d-flex justify-content-between align-items-center">
                        <span className="fw-medium text-dark fs-14">
                          {ev.evidenceRequest?.documentationArtifact}
                        </span>
                        <SpkBadge
                          Customclass={`fs-10 text-uppercase ${
                            ev.status === "APPROVED"
                              ? "bg-success-transparent text-success"
                              : ev.status === "REJECTED"
                              ? "bg-danger-transparent text-danger"
                              : ev.status === "REVIEWED"
                              ? "bg-info-transparent text-info"
                              : "bg-warning-transparent text-warning"
                          }`}
                        >
                          {ev.status}
                        </SpkBadge>
                      </div>
                    </Accordion.Header>

                    <Accordion.Body className="py-2 px-3">
                      
                      {/* Attached Files */}
                      {ev.attachedFiles && ev.attachedFiles.length > 0 ? (
                        ev.attachedFiles.map((file, i) => (
                          <div
                            key={i}
                            className="d-flex align-items-center justify-content-between py-1 border-bottom"
                          >
                            <div className="d-flex align-items-center">
                              <i className="ri-file-line fs-16 text-secondary me-2"></i>
                              <span className="fs-13">{file.fileName}</span>
                            </div>

                            <div className="d-flex align-items-center gap-2">
                              <OverlayTrigger
                                placement="top"
                                overlay={<Tooltip>View</Tooltip>}
                              >
                                <i
                                  className="ri-eye-line text-primary fs-15 cursor-pointer"
                                  onClick={() => handleView(file.fileName)}
                                ></i>
                              </OverlayTrigger>

                              <OverlayTrigger
                                placement="top"
                                overlay={<Tooltip>Download</Tooltip>}
                              >
                                <i
                                  className="ri-download-line text-primary fs-15 cursor-pointer"
                                  onClick={() => handleDownload(file.fileName)}
                                ></i>
                              </OverlayTrigger>

                              <OverlayTrigger
                                placement="top"
                                overlay={<Tooltip>Delete</Tooltip>}
                              >
                                <i
                                  className="ri-delete-bin-line text-danger fs-15 cursor-pointer"
                                  onClick={() => handleDelete(file.fileName)}
                                ></i>
                              </OverlayTrigger>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-muted fs-12">No files attached.</p>
                      )}

                      {/* Status Change Select */}
                      <div className="mt-3 d-flex align-items-center justify-content-between border-top pt-2">
                        <label className="fw-medium fs-13 text-dark">
                          Change Status:
                        </label>

                        <SpkSelect
                          name={`status-${ev.id}`}
                          option={[
                            { label: "Reviewed", value: "REVIEWED" },
                            { label: "Approved", value: "APPROVED" },
                            { label: "Rejected", value: "REJECTED" },
                          ]}
                          onChange={(selected) =>
                            handleStatusChange(ev.id, selected.value)
                          }
                          defaultvalue={{ label: ev.status, value: ev.status }}
                          searchable={false}
                        />
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </div>

          </Offcanvas.Body>
        </>
      )}
    </Offcanvas>
  );
};

export default ControlCanvas;