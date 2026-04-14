import { PERMISSIONS } from "./permissions";

export const checkAccess = (role, permission) => {
  if (!role) return false;
  const rolePermissions = PERMISSIONS[role] || [];
  return rolePermissions.includes(permission);
};
