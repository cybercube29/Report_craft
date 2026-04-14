"use client";

import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";

const AuditMethodologySection = () => {
    return (
        <SectionCard title="Audit Methodology and Criteria/Standard referred for Audit">

            <p style={{ lineHeight: "1.8" }}>
                <strong>CyberCube</strong> conducted the tests against industry best practices
                like OWASP, SANS and test cases generated based on <strong>CyberCube’s</strong>
                vast experience in the field of Application Security Testing.
            </p>

            <p style={{ lineHeight: "1.8" }}>
                The OWASP (Open Web Application Security Project) is a non-profit organization
                that focuses on improving the security of web applications. It provides resources,
                tools, and guidelines to help developers, testers, and security professionals address
                common vulnerabilities and promote secure coding practices.
            </p>

            <p style={{ lineHeight: "1.8" }}>
                The Application Security Tests were conducted on the External application as a
                <strong> Grey Box</strong> exercise; implying that the testing team was given
                the credentials about the target infrastructure. This was done to simulate as
                closely as possible from the viewpoint of a completely <strong>External attacker</strong>.
            </p>

            <p style={{ lineHeight: "1.8" }}>
                Our methodology follows a systematic process to identify vulnerabilities, assess
                their impact, and recommend effective mitigation strategies. Here is an overview
                of our approach:
            </p>

            <ol style={{ lineHeight: "1.8" }}>

                <li>
                    <strong>Requirements Gathering:</strong> Understand the application's
                    architecture, functionalities, and potential risks.
                </li>

                <li>
                    <strong>Threat Modelling:</strong> Analyse the application's components,
                    data flows and interactions to identify potential security threats.
                </li>

                <li>
                    <strong>Manual Testing:</strong> Perform manual testing to simulate
                    real-world attack scenarios including:
                    <ol type="a">
                        <li><strong>Input Validation:</strong> Test how the application handles inputs such as invalid data, special characters and SQL injections.</li>
                        <li><strong>Authentication and Authorization:</strong> Verify effectiveness of authentication and access controls.</li>
                        <li><strong>Business Logic Testing:</strong> Identify logical flaws and validation issues.</li>
                        <li><strong>Session Management:</strong> Assess session handling and cookie security.</li>
                        <li><strong>Error Handling:</strong> Ensure sensitive information is not exposed.</li>
                        <li><strong>Data Protection:</strong> Assess encryption, hashing and secure transmission.</li>
                        <li><strong>Security Configuration:</strong> Review configuration settings and server controls.</li>
                    </ol>
                </li>

                <li>
                    <strong>Automated Testing:</strong> Utilize automated tools to detect
                    common vulnerabilities like XSS, SQL injections and insecure configurations.
                </li>

                <li>
                    <strong>API and Web Services Testing:</strong> Assess APIs for common
                    vulnerabilities like injection and unauthorized access.
                </li>

                <li>
                    <strong>Security Headers and SSL/TLS:</strong> Evaluate use of security
                    headers and SSL/TLS certificates.
                </li>

                <li>
                    <strong>Vulnerability Assessment:</strong> Conduct assessments using
                    specialized tools and services.
                </li>

                <li>
                    <strong>Reporting and Recommendations:</strong> Provide comprehensive
                    report with categorized findings and risk ratings.
                </li>

                <li>
                    <strong>Remediation Assistance:</strong> Provide guidance to implement
                    recommended mitigation measures.
                </li>

                <li>
                    <strong>Reassessment:</strong> Perform retesting to verify issues have
                    been adequately addressed.
                </li>

            </ol>

        </SectionCard>
    );
};

export default AuditMethodologySection;