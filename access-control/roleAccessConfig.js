import { ROLES } from "./roles";

export const RoleAccessConfig = {

    // 🔹 Dashboard Titles
    dashboardTitle: {
        [ROLES.CLIENT_USER]: "All Reports",

        [ROLES.CLIENT_REPORT_MAKER]: "Report Maker Dashboard",

        [ROLES.CLIENT_REPORT_REVIEWER]: "Report Reviewer Dashboard",

        [ROLES.CLIENT_REPORT_APPROVER]: "Report Approver Dashboard",

        [ROLES.CLIENT_REPORT_SENDER]: "Report Sender Dashboard",
    },

    // 🔹 Dashboard Status Visibility
    dashboard: {
        [ROLES.CLIENT_USER]: ["Draft", "InProgress", "Reviewed", "Approved", "Rejected", "Published"],

        [ROLES.CLIENT_REPORT_MAKER]: ["Draft", "InProgress"],

        [ROLES.CLIENT_REPORT_REVIEWER]: ["Draft", "InProgress", "Reviewed"],

        [ROLES.CLIENT_REPORT_APPROVER]: ["Draft", "InProgress", "Reviewed", "Approved", "Published"],

        [ROLES.CLIENT_REPORT_SENDER]: ["Published"],
    },

    // 🔹 Project Workflow Status Control
    projectWorkflow: {
        [ROLES.CLIENT_USER]: ["Draft", "SubmitForReview", "Reviewed", "Approved", "Published"],

        [ROLES.CLIENT_REPORT_MAKER]: ["Draft", "SubmitForReview"],

        [ROLES.CLIENT_REPORT_REVIEWER]: ["SubmitForReview", "Reviewed"],

        [ROLES.CLIENT_REPORT_APPROVER]: ["Reviewed", "Approved", "Published"],

        [ROLES.CLIENT_REPORT_SENDER]: ["Published"],
    },

    canCreateProject: {
        [ROLES.CLIENT_USER]: true,
        [ROLES.CLIENT_REPORT_MAKER]: true,
        [ROLES.CLIENT_REPORT_REVIEWER]: false,
        [ROLES.CLIENT_REPORT_APPROVER]: false,
        [ROLES.CLIENT_REPORT_SENDER]: false,
    },
    capabilities: {
        [ROLES.CLIENT_USER]: {
            canEdit: true,
            canGenerate: false,
        },
        [ROLES.CLIENT_REPORT_MAKER]: {
            canEdit: true,
            canGenerate: false,
        },
        [ROLES.CLIENT_REPORT_REVIEWER]: {
            canEdit: true,
            canGenerate: false,
        },
        [ROLES.CLIENT_REPORT_APPROVER]: {
            canEdit: true,
            canGenerate: false,
        },
        [ROLES.CLIENT_REPORT_SENDER]: {
            canEdit: false,
            canGenerate: true,
        },
    },

};