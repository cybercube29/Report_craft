import { ROLES } from "@/access-control/roles";
import { ADMIN_ROUTES, SUPER_ROUTES, USER_ROUTES } from "@/routes/routes";
import { Dashboardicon, ManageClientsicon, Settingsicon, Supporticon, ManageUsericon, TemplateManagementicon, ManageDepartmenticon, ManageCustomericon, ManageProjecticon, Projecticon, Clienticon } from "./menuicons";

export const MENUITEMS = [
  {
    path: "/",
    title: "Dashboard",
    icon: Dashboardicon,
    type: "link",
    allowedRoles: [ROLES.SUPER, ROLES.CLIENT_ADMIN, ROLES.CLIENT_USER],
  },
  // Super only
  {
    path: SUPER_ROUTES.MANAGE_CLIENT,
    title: "Manage Client",
    icon: ManageClientsicon,
    type: "link",
    allowedRoles: [ROLES.SUPER],
  },
  {
    path: SUPER_ROUTES.TEMPLATE_MANAGEMENT,
    title: "Manage Template",
    icon: TemplateManagementicon,
    type: "link",
    allowedRoles: [ROLES.SUPER],
  },


  // Client Admin only
  {
    path: ADMIN_ROUTES.CLIENT_DASHBOARD,
    title: "Dashboard",
    icon: Dashboardicon,
    type: "link",
    allowedRoles: [ROLES.CLIENT_ADMIN],
  },

  {
    path: ADMIN_ROUTES.MANAGE_DEPARTMENT,
    title: "Manage Department",
    icon: ManageDepartmenticon,
    type: "link",
    allowedRoles: [ROLES.CLIENT_ADMIN],
  },
  {
    path: ADMIN_ROUTES.MANAGE_USER,
    title: "Manage User",
    icon: ManageUsericon,
    type: "link",
    allowedRoles: [ROLES.CLIENT_ADMIN],
  },
  {
    path: ADMIN_ROUTES.MANAGE_CUSTOMER,
    title: "Manage Customer",
    icon: ManageCustomericon,
    type: "link",
    allowedRoles: [ROLES.CLIENT_ADMIN],
  },
  {
    path: ADMIN_ROUTES.MANAGE_PROJECT,
    title: "Manage Project",
    icon: ManageProjecticon,
    type: "link",
    allowedRoles: [ROLES.CLIENT_ADMIN],
  },
  //CLient User

  {
    path: USER_ROUTES.MY_PROJECT,
    title: "My Projects",
    icon: Projecticon,
    type: "link",
    allowedRoles: [ROLES.CLIENT_USER],
  },
  {
    path: USER_ROUTES.MY_CLIENTS,
    title: "My Clients",
    icon: Clienticon,
    type: "link",
    allowedRoles: [ROLES.CLIENT_USER],
  },
  //Common sections for all 
  {
    path: ADMIN_ROUTES.SETTINGS,
    title: "Settings & Administration",
    icon: Settingsicon,
    type: "link",
    allowedRoles: [ROLES.CLIENT_ADMIN, ROLES.SUPER, ROLES.CLIENT_USER],
  },
  {
    path: ADMIN_ROUTES.SUPPORT,
    title: "Support & Help Center",
    icon: Supporticon,
    type: "link",
    allowedRoles: [ROLES.CLIENT_ADMIN, ROLES.SUPER, ROLES.CLIENT_USER],
  },



];