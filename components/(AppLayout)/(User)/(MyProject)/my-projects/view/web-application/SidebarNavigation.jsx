"use client";
import TocSection from "./dynamic-page/TocSection";

const SidebarNavigation = ({
    observations = [],
    currentIndex,
    setCurrentIndex,
    setSection,
    activeSection,
}) => {
    const obsItems = observations.map((o, i) => ({
        id: o?.id ?? i,
        label: `Observation ${i + 1}`,
    }));

    const pocItems = observations.map((o, i) => ({
        id: o?.id ?? i,
        label: `POC ${i + 1}`,
    }));

    return (
        <div style={{ padding: 4 }}>
            <div className="fw-bold mb-2" style={{ fontSize: 12 }}>
                Table Of Contents
            </div>

            {/* ✅ Leaf sections: NO subitems */}
            <TocSection
                title="Cover Page"
                items={[]}
                isActiveHeader={activeSection === "cover"}
                onHeaderClick={() => setSection("cover")}
            />

            <TocSection
                title="Document Control"
                items={[]}
                isActiveHeader={activeSection === "document"}
                onHeaderClick={() => setSection("document")}
            />

            <TocSection
                title="Introduction"
                items={[]}
                isActiveHeader={activeSection === "introduction"}
                onHeaderClick={() => setSection("introduction")}
            />

            <TocSection
                title="Engagement Scope"
                items={[]}
                isActiveHeader={activeSection === "engagement"}
                onHeaderClick={() => setSection("engagement")}
            />

            <TocSection
                title="Auditing Team"
                items={[]}
                isActiveHeader={activeSection === "auditTeam"}
                onHeaderClick={() => setSection("auditTeam")}
            />

            <TocSection
                title="Audit Timeline"
                items={[]}
                isActiveHeader={activeSection === "auditTimeline"}
                onHeaderClick={() => setSection("auditTimeline")}
            />

            <TocSection
                title="Audit Methodology"
                items={[]}
                isActiveHeader={activeSection === "auditMethodology"}
                onHeaderClick={() => setSection("auditMethodology")}
            />

            <TocSection
                title="Tools / Software Used"
                items={[]}
                isActiveHeader={activeSection === "tools"}
                onHeaderClick={() => setSection("tools")}
            />

            <TocSection
                title="Executive Summary"
                items={[]}
                isActiveHeader={activeSection === "executive"}
                onHeaderClick={() => setSection("executive")}
            />

            <TocSection
                title="Detailed Technical Findings"
                items={[]}
                isActiveHeader={activeSection === "detailedFindings"}
                onHeaderClick={() => setSection("detailedFindings")}
            />
            {/* ✅ Groups: Observations + POC have subitems */}
            <TocSection
                title="Observations"
                items={obsItems}
                defaultOpen={true}
                isActiveHeader={activeSection === "observation"}
                activeIndex={activeSection === "observation" ? currentIndex : null}
                onHeaderClick={() => setSection("observation")}
                onClick={(idx) => {
                    setCurrentIndex(idx);
                    setSection("observation");
                }}
            />

            <TocSection
                title="Proof Of Concept"
                items={pocItems}
                defaultOpen={false}
                isActiveHeader={activeSection === "poc"}
                activeIndex={activeSection === "poc" ? currentIndex : null}
                onHeaderClick={() => setSection("poc")}
                onClick={(idx) => {
                    setCurrentIndex(idx);
                    setSection("poc");
                }}
            />

            <TocSection
                title="List of Test Cases"
                items={[]}
                isActiveHeader={activeSection === "testCases"}
                onHeaderClick={() => setSection("testCases")}
            />
        </div>
    );
};

export default SidebarNavigation;