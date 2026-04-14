"use client";

import { useState } from "react";
import { Button } from "react-bootstrap";
import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";

const DetailedTechnicalFindingsSection = () => {
    const [page, setPage] = useState(1);

    const headingOrange = {
        color: "#e67e22",
        fontWeight: 700,
        marginTop: 6,
        marginBottom: 12,
    };

    const para = { lineHeight: "1.8", fontSize: 14, marginBottom: 14, color: "#222" };

    const table = {
        width: "100%",
        borderCollapse: "collapse",
        fontSize: 13,
        marginTop: 10,
        marginBottom: 18,
    };

    const th = {
        background: "#083c52",
        color: "#fff",
        padding: "8px 10px",
        border: "1px solid #2d2d2d",
        textAlign: "center",
        fontWeight: 700,
    };

    const td = {
        border: "1px solid #2d2d2d",
        padding: "10px 10px",
        verticalAlign: "top",
        lineHeight: "1.6",
    };

    const sevCell = (bg) => ({
        ...td,
        background: bg,
        color: "#fff",
        fontWeight: 700,
        textAlign: "center",
        width: 140,
        verticalAlign: "middle",
    });

    const sectionTitle = {
        fontWeight: 700,
        marginTop: 18,
        marginBottom: 8,
        fontSize: 14,
    };

    return (
        <SectionCard title={"Detailed Technical Findings"}>
            {/* ===================== PAGE 1 ===================== */}
            {page === 1 && (
                <>
                    <p style={para}>
                        During the course of this assessment, we have found vulnerabilities such as Outdated Query
                        Version in Use, Concurrent Login Allowed, Missing Content Security Policy, etc.
                    </p>

                    <div style={{ ...headingOrange, fontSize: 18 }}>Vulnerability Discovery Phase</div>

                    <p style={para}>
                        During this phase, consultants attempted to discover vulnerabilities in all the systems that
                        are reachable from the <strong>Internet</strong>. These vulnerabilities are then researched,
                        and wherever possible, exploited.
                    </p>

                    <div style={sectionTitle}>Vulnerability Title</div>
                    <p style={para}>
                        The vulnerability title is a short one-line description of the vulnerability discovered.
                        This information bar is color coded according to the risk level as follows:
                    </p>

                    <div style={sectionTitle}>Severity</div>
                    <p style={para}>Below is a description of all the sections in the vulnerability discovery phase.</p>

                    {/* ✅ Severity Table (Critical/High) */}
                    <table style={table}>
                        <thead>
                            <tr>
                                <th style={th}>Severity</th>
                                <th style={th}>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={sevCell("#b30000")}>Critical</td>
                                <td style={td}>
                                    The defect that results in the termination of the complete system or one or more component
                                    of the system and causes extensive corruption of the data. The failed function is unusable
                                    and there is no acceptable alternative method to achieve the required results then the
                                    severity will be stated as critical.
                                </td>
                            </tr>
                            <tr>
                                <td style={sevCell("#ff0000")}>High</td>
                                <td style={td}>
                                    This risk level indicates that successful exploitation of the vulnerability may result in
                                    a significant impact to the confidentiality, integrity or availability of the information
                                    accessible through the application or even the backend resources like databases, operating
                                    systems, etc. It may also lead to damage of reputation.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </>
            )}

            {/* ===================== PAGE 2 ===================== */}
            {page === 2 && (
                <>
                    {/* ✅ Severity Table (Medium/Low) */}
                    <table style={table}>
                        <thead>
                            <tr>
                                <th style={th}>Severity</th>
                                <th style={th}>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td
                                    style={{
                                        ...td,
                                        background: "#f2b705",
                                        color: "#fff",
                                        fontWeight: 700,
                                        textAlign: "center",
                                        width: 140,
                                        verticalAlign: "middle",
                                    }}
                                >
                                    Medium
                                </td>
                                <td style={td}>
                                    This risk level indicates that successful exploitation of the vulnerability may reveal
                                    information about the application and its underlying infrastructure that may be used by an
                                    attacker in conjunction with another vulnerability to gain further access.
                                </td>
                            </tr>
                            <tr>
                                <td
                                    style={{
                                        ...td,
                                        background: "#7ac943",
                                        color: "#fff",
                                        fontWeight: 700,
                                        textAlign: "center",
                                        width: 140,
                                        verticalAlign: "middle",
                                    }}
                                >
                                    Low
                                </td>
                                <td style={td}>
                                    This risk level indicates that successful exploitation of the vulnerability may result in
                                    little or no loss of sensitive information, but may enable an attacker to gain enough
                                    information regarding the application and its underlying infrastructure, which he/she may
                                    use to narrow down the attack approach.
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div style={sectionTitle}>Status</div>
                    <p style={para}>
                        Vulnerability status: <strong>[Open]</strong> Active security risk. <strong>[Closed]</strong>{" "}
                        Mitigated successfully. <strong>[Risk Accepted]</strong> Monitored with documented acceptance due
                        to business constraints.
                    </p>

                    <div style={sectionTitle}>Abstract</div>
                    <p style={para}>
                        Abstract describes the flaw or bug that caused the vulnerability. This is a brief explanation of
                        the vulnerability.
                    </p>

                    <div style={sectionTitle}>CWE ID/CVE ID</div>
                    <p style={para}>
                        The Common Weakness Enumeration (CWE™) is a list of software weaknesses. CWE ID is given to find
                        more information regarding the particular vulnerability.
                    </p>
                </>
            )}

            {/* ===================== PAGE 3 ===================== */}
            {page === 3 && (
                <>
                    <div style={sectionTitle}>Ease of Exploitation</div>
                    <p style={para}>
                        This section provides a metric for the skill level required to exploit the vulnerability. The
                        categories are:
                    </p>

                    {/* ✅ Ease Table */}
                    <table style={table}>
                        <thead>
                            <tr>
                                <th style={th}>Metric</th>
                                <th style={th}>Skill Level</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ ...td, fontWeight: 700 }}>Easy</td>
                                <td style={td}>Casual user</td>
                            </tr>
                            <tr>
                                <td style={{ ...td, fontWeight: 700 }}>Medium</td>
                                <td style={td}>Computer savvy individual</td>
                            </tr>
                            <tr>
                                <td style={{ ...td, fontWeight: 700 }}>Hard</td>
                                <td style={td}>Determined hacker</td>
                            </tr>
                        </tbody>
                    </table>

                    <div style={sectionTitle}>Impact</div>
                    <p style={para}>
                        The impact describes the severity and effect of a potential attack based on successful
                        exploitation of the vulnerability, on the company&apos;s business.
                    </p>

                    <div style={sectionTitle}>Applications Affected/Affected Infrastructure</div>
                    <p style={para}>
                        This section provides details of the affected or vulnerable details which includes IP,
                        Application, infrastructure components along with the parameter&apos;s details.
                    </p>

                    <div style={sectionTitle}>Recommendation</div>
                    <p style={para}>
                        This section provides solutions or workarounds to mitigate the risk arising from this
                        vulnerability.
                    </p>

                    <div style={sectionTitle}>Reference</div>
                    <p style={para}>
                        This section offers links to the pages corresponding to the aforementioned CWE/CVE IDs, as well
                        as the relevant OWASP page.
                    </p>

                    <div style={sectionTitle}>New or Repeat Observation</div>
                    <p style={para}>
                        This section delineates whether the identified weakness or vulnerability has been previously
                        discovered.
                    </p>
                </>
            )}

            {/* ✅ Local Next/Prev for 3 pages */}
            <div className="d-flex justify-content-between mt-4">
                <Button variant="secondary" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                    Previous
                </Button>

                <Button variant="primary" onClick={() => setPage((p) => Math.min(3, p + 1))} disabled={page === 3}>
                    Next
                </Button>
            </div>
        </SectionCard >
    );
};

export default DetailedTechnicalFindingsSection;