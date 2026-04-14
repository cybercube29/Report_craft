import { ROLES } from "./roles";

export const WorkflowTransitionConfig = {

    [ROLES.CLIENT_REPORT_MAKER]: {
        Draft: ["InProgress"],
        InProgress: ["SubmitForReview"],
    },

    [ROLES.CLIENT_REPORT_REVIEWER]: {
        SubmitForReview: ["Reviewed", "Draft"],
    },

    [ROLES.CLIENT_REPORT_APPROVER]: {
        Reviewed: ["Approved"],
        Approved: ["Published"],
    },

    [ROLES.CLIENT_REPORT_SENDER]: {
        Published: [],
    },
};