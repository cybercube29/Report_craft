"use client";

import { ROLES } from "@/access-control/roles";
import ClientDashboard from "@/components/dashboard/client";
import SuperDashboard from "@/components/dashboard/super";
import UserDashboard from "@/components/dashboard/user";
import { useUserInfo } from "@/shared/hooks/userInfo/useUserInfo";
import { useRoleContext } from "@/shared/layouts-components/contextapi";

import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import Seo from "@/shared/layouts-components/seo/seo";

const Dashboard = () => {
  const { roles, isLoaded, isSuperAdmin, isClientAdmin } = useUserInfo();
  const { selectedRole, setRole } = useRoleContext();

  // Determine which dashboard to show based on user roles
  const getDashboardType = () => {
    if (!isLoaded || !roles || roles.length === 0) {
      return null; // Loading or no roles
    }

    // If selectedRole is set and user is not super, use selectedRole
    if (selectedRole && !isSuperAdmin) {
      return selectedRole;
    }

    // Priority: SUPER > CLIENT_ADMIN > CLIENT_USER (or other roles)
    if (isSuperAdmin) {
      return ROLES.SUPER;
    } else if (isClientAdmin) {
      return ROLES.CLIENT_ADMIN;
    } else if (roles.includes(ROLES.CLIENT_USER)) {
      return ROLES.CLIENT_USER;
    } else {
      // Default to CLIENT_USER if no specific role matches
      return ROLES.CLIENT_USER;
    }
  };

  const dashboardType = getDashboardType();
  const selectedValue = selectedRole || dashboardType || "";

  // Get available roles for the selector (exclude SUPER)
  const availableRoles = roles?.filter(role => role !== ROLES.SUPER) || [];

  const renderDashboard = () => {
    switch (dashboardType) {
      case ROLES.SUPER:
        return <SuperDashboard />;

      case ROLES.CLIENT_ADMIN:
        return <ClientDashboard />;

      case ROLES.CLIENT_USER:
        return <UserDashboard />;

      default:
        return <div className="text-center p-4">No Dashboard Found</div>;
    }
  };

  return (
    <>
      <Pageheader
        title="Home"
        currentpage="Dashboard"
        activepage="Dashboard"
      // backAction={false}
      />
      {!isSuperAdmin && isLoaded && availableRoles.length > 1 && (
        <div className="mb-4">
          <label htmlFor="roleSelect" className="form-label">Select Role:</label>
          <select
            id="roleSelect"
            className="form-select"
            onChange={(e) => setRole(e.target.value)}
            value={selectedValue}
          >
            {availableRoles.map((role) => (
              <option key={role} value={role}>
                {role === ROLES.CLIENT_ADMIN ? "Client Admin" : role === ROLES.CLIENT_USER ? "Client User" : role}
              </option>
            ))}
          </select>
        </div>
      )}
      {renderDashboard()}
    </>
  );
};

export default Dashboard;