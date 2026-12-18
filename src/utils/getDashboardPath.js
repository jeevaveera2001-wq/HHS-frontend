/* =====================================
   Role dashboard routes
===================================== */

export const STAFF_ADMIN_ROLES = [
  "super_admin",
  "admin",
  "operations_manager",
  "property_admin",
  "booking_manager",
  "finance_manager",
  "support",
];

export const isStaffOrAdminRole = (role) => {
  return STAFF_ADMIN_ROLES.includes(normalizeRole(role));
};

const dashboardPaths = {
  super_admin:
    "/super-admin",

  admin:
    "/super-admin",

  operations_manager:
    "/super-admin",

  property_admin:
    "/property-admin",

  booking_manager:
    "/booking-admin",

  finance_manager:
    "/finance",

  support:
    "/support",

  owner:
    "/owner",

  /*
   * Customers go to the homepage
   * after successful login.
   */

  customer:
    "/dashboard",
};

/* =====================================
   Normalize user role
===================================== */

const normalizeRole = (
  role
) => {
  if (
    typeof role !== "string" ||
    !role.trim()
  ) {
    return "customer";
  }

  return role
    .trim()
    .toLowerCase()
    .replaceAll(
      " ",
      "_"
    )
    .replaceAll(
      "-",
      "_"
    );
};

/* =====================================
   Get destination by role
===================================== */

const getDashboardPath = (
  role
) => {
  const normalizedRole =
    normalizeRole(role);

  return (
    dashboardPaths[
      normalizedRole
    ] || "/"
  );
};

/* =====================================
   Check supported role
===================================== */

const hasDashboardPath = (
  role
) => {
  const normalizedRole =
    normalizeRole(role);

  return Object.prototype.hasOwnProperty.call(
    dashboardPaths,
    normalizedRole
  );
};

export {
  dashboardPaths,
  normalizeRole,
  hasDashboardPath,
};

export default getDashboardPath;