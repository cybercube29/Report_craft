import { CURRENT_USER } from "./currentUser";
import { RoleAccessConfig } from "./roleAccessConfig";
import { WorkflowTransitionConfig } from "./WorkflowTransitionConfig";

const role = CURRENT_USER.role;

export const PermissionEngine = {

    // 🔹 Expose role only if absolutely needed (debug purpose)
    getRole() {
        return role;
    },

    // 🔹 Dashboard
    getDashboardTitle() {
        return RoleAccessConfig.dashboardTitle[role] || "Dashboard";
    },

    getDashboardStatuses() {
        return RoleAccessConfig.dashboard[role] || [];
    },

    // 🔹 Project Creation
    canCreateProject() {
        return RoleAccessConfig.canCreateProject[role] || false;
    },

    // 🔹 Workflow Transitions
    getAllowedTransitions(currentStatus) {
        return WorkflowTransitionConfig[role]?.[currentStatus] || [];
    },

    canTransition(currentStatus, nextStatus) {
        return this.getAllowedTransitions(currentStatus)
            .includes(nextStatus);
    },


    canEditProject() {
        return RoleAccessConfig.capabilities?.[role]?.canEdit || false;
    },

    canGenerateReport() {
        return RoleAccessConfig.capabilities?.[role]?.canGenerate || false;
    },

};