"use client";

import SectionCard from "@/components/shared/page-wrapper-report/SectionCard";

const IntroductionSection = () => {
    return (
        <SectionCard title="Introduction">

            {/* 🔹 Main Paragraph */}
            <p className="text-muted" style={{ lineHeight: "1.8" }}>
                CyberCube Services Pvt. Ltd. (Hereafter refer as “CyberCube”)
                is empanelled by CERT-In for providing information security auditing
                service, has performed cyber security assessment to identify the gaps
                over the infrastructure, applications and processes around business
                applications runs at <strong>ABCD ORGANIZATION</strong>.
            </p>

            {/* 🔹 Objective */}
            <h6 className="fw-bold mt-4">Objective</h6>
            <p className="text-muted" style={{ lineHeight: "1.8" }}>
                The objective is to enhance cyber security of information
                infrastructure and underlying environment and prepare
                <strong> ABCD ORGANIZATION </strong> to respond to cybersecurity incidents.
            </p>

            {/* 🔹 Assumptions and Limitations */}
            <h6 className="fw-bold mt-4">Assumptions and Limitations</h6>
            <p className="text-muted" style={{ lineHeight: "1.8" }}>
                The Initial Testing was conducted from 11<sup>th</sup> November 2025
                to 3<sup>rd</sup> December 2025. The timings for the test were from
                10:00 a.m. IST to 17:00 p.m. IST.
            </p>

            {/* 🔹 Sampling */}
            <h6 className="fw-bold mt-4">Sampling</h6>
            <p className="text-muted">N/A</p>

            {/* 🔹 Exclusions */}
            <h6 className="fw-bold mt-4">Exclusions</h6>
            <p className="text-muted">N/A</p>

        </SectionCard>
    );
};

export default IntroductionSection;