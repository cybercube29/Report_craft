"use client";

import { Table } from "react-bootstrap";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";
import KeyValueRow from "@/components/shared/page-wrapper-report/KeyValueRow";

const DocumentControlSection = ({ documentData = {}, setDocumentData }) => {

    const {
        changeHistory = [],
        distributionList = []
    } = documentData;

    const handleChange = (field, value) => {
        setDocumentData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleArrayChange = (key, index, field, value) => {
        const updated = [...(documentData[key] || [])];
        updated[index] = {
            ...updated[index],
            [field]: value
        };

        handleChange(key, updated);
    };

    return (
        <SectionCard title="Document Control">

            <h6 className="fw-bold text-center mt-3 mb-3">
                Document Preparation
            </h6>

            <Table bordered>
                <tbody>
                    <KeyValueRow label="Document Title" name="title" value={documentData.title} onChange={handleChange} />
                    <KeyValueRow label="Document ID" name="documentId" value={documentData.documentId} onChange={handleChange} />
                    <KeyValueRow label="Document Version" name="version" value={documentData.version} onChange={handleChange} />
                    <KeyValueRow label="Prepared By" name="preparedBy" value={documentData.preparedBy} onChange={handleChange} />
                    <KeyValueRow label="Reviewed By" name="reviewedBy" value={documentData.reviewedBy} onChange={handleChange} />
                    <KeyValueRow label="Approved By" name="approvedBy" value={documentData.approvedBy} onChange={handleChange} />
                    <KeyValueRow label="Released By" name="releasedBy" value={documentData.releasedBy} onChange={handleChange} />
                    <KeyValueRow label="Release Date" name="releaseDate" type="date" value={documentData.releaseDate} onChange={handleChange} />
                </tbody>
            </Table>

            {/* ================= CHANGE HISTORY ================= */}
            <h6 className="fw-bold text-center mt-5 mb-3">
                Document Change History
            </h6>

            <Table bordered hover>
                <thead className="table-light">
                    <tr>
                        <th>Version</th>
                        <th>Date</th>
                        <th>Remarks</th>
                    </tr>
                </thead>
                <tbody>
                    {changeHistory.map((item, index) => (
                        <tr key={index}>
                            <td>
                                <input
                                    className="form-control"
                                    value={documentData.version} onChange={handleChange}
                                />
                            </td>
                            <td>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={item.date || ""}
                                    onChange={(e) =>
                                        handleArrayChange("changeHistory", index, "date", e.target.value)
                                    }
                                />
                            </td>
                            <td>
                                <input
                                    className="form-control"
                                    value={item.remarks || ""}
                                    onChange={(e) =>
                                        handleArrayChange("changeHistory", index, "remarks", e.target.value)
                                    }
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            {/* ================= DISTRIBUTION LIST ================= */}
            <h6 className="fw-bold text-center mt-5 mb-3">
                Document Distribution List
            </h6>

            <Table bordered hover>
                <thead className="table-light">
                    <tr>
                        <th>Name</th>
                        <th>Organization</th>
                        <th>Designation</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {distributionList.map((item, index) => (
                        <tr key={index}>
                            {["name", "organization", "designation", "email"].map((field) => (
                                <td key={field}>
                                    <input
                                        className="form-control"
                                        value={item[field] || ""}
                                        onChange={(e) =>
                                            handleArrayChange("distributionList", index, field, e.target.value)
                                        }
                                    />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </Table>

        </SectionCard>
    );

};

export default DocumentControlSection;
