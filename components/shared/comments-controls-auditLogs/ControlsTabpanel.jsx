"use client";

import SpkSelect from "@/shared/@spk-reusable-components/reusable-plugins/spk-reactselect";
import SpkBadge from "@/shared/@spk-reusable-components/reusable-uielements/spk-badge";
import SpkListgroup from "@/shared/@spk-reusable-components/reusable-uielements/spk-listgroup";
import { getFiltersForControls } from "@/shared/redux/clientSlices/controlFilters/thunk";
import { getEvidenceRelatedControls } from "@/shared/redux/clientSlices/evidenceRelatedControls/thunk";
import { getFrameworksByClient } from "@/shared/redux/frameworksByClient/thunk";
import { useEffect, useState } from "react";
import { Col, ListGroup, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import CustomPageLoader from "../common/CustomPageLoader";

const ControlsTabpanel = ({ evidenceIdForMappedCCF }) => {
  const dispatch = useDispatch();

  // --------------------------
  // Fetch Evidence Related Controls
  // --------------------------
  const {
    isLoading: isLoadingEvidenceRelatedControls,
    isLoaded: isLoadedEvidenceRelatedControls,
    data: evidenceRelatedControlsData,
  } = useSelector((state) => state?.EvidenceRelatedControls);

  useEffect(() => {
    if (!isLoadedEvidenceRelatedControls && evidenceIdForMappedCCF) {
      dispatch(getEvidenceRelatedControls(evidenceIdForMappedCCF));
    }
  }, [isLoadedEvidenceRelatedControls, dispatch, evidenceIdForMappedCCF]);

  // --------------------------
  // Search + Filter States
  // --------------------------
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("ALL");
  const [selectedFramework, setSelectedFramework] = useState("ALL");

  // --------------------------
  // Fetch Domain filter from API
  // --------------------------
  const {
    isLoading: isLoadingFiltersForControls,
    isLoaded: isLoadedFiltersForControls,
    data: filtersForControlsData,
  } = useSelector((state) => state?.FiltersForControls);

  const domainList = filtersForControlsData?.ccfDomain || [];

  const domainOptions = [
    { value: "ALL", label: "All" },
    ...domainList.map((domain) => ({
      value: domain,
      label: domain,
    })),
  ];

  useEffect(() => {
    if (!isLoadedFiltersForControls) {
      dispatch(getFiltersForControls());
    }
  }, [dispatch, isLoadedFiltersForControls]);

  // --------------------------
  // Fetch Framework List
  // --------------------------
  const {
    data: dataFrameworksByClient,
    isLoaded: isLoadedFrameworksByClient,
    isLoading: isLoadingFrameworksByClient,
  } = useSelector((state) => state.FrameworksByClient);

  const frameworkList = dataFrameworksByClient?.data?.content;
  const activeFrameworkList = frameworkList?.filter(
    (fw) => fw.status === "ACTIVE" && fw.frameworkType !== "CCF"
  );

  const frameworkOptions = [
    { value: "ALL", label: "All" },
    ...(activeFrameworkList?.map((framework) => ({
      value: framework.frameworkName,
      label: framework.frameworkName,
    })) || []),
  ];

  useEffect(() => {
    if (!isLoadedFrameworksByClient) {
      dispatch(getFrameworksByClient());
    }
  }, [dispatch, isLoadedFrameworksByClient]);

  // --------------------------
  // MASTER FILTER LOGIC
  // --------------------------
  const filteredControls = evidenceRelatedControlsData?.filter((item) => {
    const searchMatch =
      item.ccfControl?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.ccfControlDescription
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      item.ccfNumber?.toLowerCase().includes(searchTerm.toLowerCase());

    const domainMatch =
      selectedDomain === "ALL" || item.ccfDomain === selectedDomain;

    const frameworkMatch =
      selectedFramework === "ALL" ||
      item.mappedFrameworks.some(
        (fw) => fw.frameworkName === selectedFramework
      );

    return searchMatch && domainMatch && frameworkMatch;
  });

  // Loader
  if (isLoadingEvidenceRelatedControls) {
    return (
      <CustomPageLoader
        messages={[
          "Evidence related controls are loading…",
          "Preparing controls data…",
        ]}
        subTitle="Fetching controls data…"
        isLoading={isLoadingEvidenceRelatedControls}
      />
    );
  }

  return (
    <>
      {/* ---------------- Filters Row ---------------- */}
      <Row>
        <Col lg={3}>
          <label className="fw-medium mb-1">
            Search control, title, description
          </label>
          <input
            type="text"
            placeholder="Search..."
            className="form-control mb-3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Col>

        <Col lg={9}>
          <Row className="justify-content-end">
            <Col lg={3}>
              <label className="fw-medium mb-1">Filter by Domain</label>
              <SpkSelect
                name="domains"
                option={domainOptions}
                mainClass="basic-multi-select"
                classNameprefix={"Select2"}
                searchable={false}
                menuplacement="auto"
                onChange={(v) => setSelectedDomain(v?.value)}
              />
            </Col>

            <Col lg={3}>
              <label className="fw-medium mb-1">Filter by Framework</label>
              <SpkSelect
                name="frameworks"
                option={frameworkOptions}
                mainClass="basic-multi-select"
                classNameprefix={"Select2"}
                searchable={false}
                menuplacement="auto"
                onChange={(v) => setSelectedFramework(v?.value)}
              />
            </Col>
          </Row>
        </Col>
      </Row>

      {/* ---------------- List View ---------------- */}
      <SpkListgroup
        as="ol"
        Numbered={true}
        style={{ height: "300px", overflowY: "scroll" }}
      >
        {filteredControls?.length === 0 ? (
          <ListGroup.Item className="text-center text-muted py-5">
            <span className="fw-semibold">No matching controls found.</span>
          </ListGroup.Item>
        ) : (
          filteredControls?.map((item, index) => (
            <ListGroup.Item
              as="li"
              className="list-group-item d-flex justify-content-between align-items-start"
              key={index}
            >
              <div className="ms-2 me-auto text-muted">
                <div className="fw-semibold fs-14 text-default">
                  {item.ccfControl}
                </div>
                {item.ccfControlDescription}
              </div>

              <SpkBadge variant="secondary" Customclass={"fs-12"}>
                Mapped framework : {item.mappedFrameworks.length}
              </SpkBadge>
            </ListGroup.Item>
          ))
        )}
      </SpkListgroup>
    </>
  );
};

export default ControlsTabpanel;
