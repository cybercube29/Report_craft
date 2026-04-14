export const buildAuditTeamFromProject = (projectData = {}) => {
    if (!projectData) return [];

    const roles = ["createdBy", "reviewer", "approver"];

    return roles
        .map((role, index) => ({
            id: `${Date.now()} -${index} `, // ✅ dynamic unique id

            name: projectData?.[`${role} Name`] || "",
            designation: projectData?.[`${role} Designation`] || "",
            email: projectData?.[`${role} Email`] || "",

            qualification: "",
            certListed: ""
        }))
        .filter(member => member.name); // 🔥 empty remove


};
