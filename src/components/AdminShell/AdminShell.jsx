import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import getDashboardPath from "../../utils/getDashboardPath";

const ALL_NAV_ITEMS = [
  {
    icon: "grid_view",
    title: "Dashboard",
    path: "/super-admin",
    roles: ["super_admin", "admin", "operations_manager"],
  },
  {
    icon: "group",
    title: "Users",
    path: "/super-admin/users",
    roles: ["super_admin", "admin", "operations_manager", "property_admin", "support"],
  },
  {
    icon: "real_estate_agent",
    title: "Property Owners",
    path: "/super-admin/owners",
    roles: ["super_admin", "admin", "operations_manager", "property_admin", "support"],
  },
  {
    icon: "assignment_ind",
    title: "Owner Requests",
    path: "/super-admin/owner-requests",
    roles: ["super_admin", "admin", "operations_manager", "property_admin"],
  },
  {
    icon: "apartment",
    title: "Properties",
    path: "/super-admin/properties",
    roles: ["super_admin", "admin", "operations_manager", "property_admin"],
  },
  {
    icon: "calendar_month",
    title: "Bookings",
    path: "/super-admin/bookings",
    roles: ["super_admin", "admin", "operations_manager", "booking_manager"],
  },
  {
    icon: "star_rate",
    title: "Reviews",
    path: "/super-admin/reviews",
    roles: ["super_admin", "admin", "operations_manager"],
  },
  {
    icon: "support_agent",
    title: "Support",
    path: "/support",
    roles: [
      "super_admin",
      "admin",
      "operations_manager",
      "support",
      "property_admin",
      "booking_manager",
      "finance_manager",
    ],
  },
  {
    icon: "mail",
    title: "Enquiries",
    path: "/super-admin/enquiries",
    roles: ["super_admin", "admin", "operations_manager"],
  },
  {
    icon: "account_balance_wallet",
    title: "Finance",
    path: "/finance",
    roles: ["super_admin", "admin", "operations_manager", "finance_manager", "booking_manager"],
  },
  {
    icon: "account_balance",
    title: "Payout Accounts",
    path: "/finance/payout-accounts",
    roles: ["super_admin", "admin", "operations_manager", "finance_manager"],
  },
  {
    icon: "badge",
    title: "Staff",
    path: "/super-admin/staff",
    roles: ["super_admin", "operations_manager"],
  },
  {
    icon: "star",
    title: "Featured Properties",
    path: "/super-admin/featured",
    roles: ["super_admin", "admin", "operations_manager"],
  },
  {
    icon: "article",
    title: "Blogs & AI Writer",
    path: "/super-admin/blogs",
    roles: [
      "super_admin",
      "admin",
      "operations_manager",
      "property_admin",
      "booking_manager",
      "finance_manager",
      "support",
    ],
  },
];

function getInitials(name) {
  if (!name?.trim()) return "A";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return parts[0][0].toUpperCase();
}

function AdminShell({ children, badgeCounts = {} }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const role = user?.role || "";
  const homePath = getDashboardPath(role);

  const navItems = ALL_NAV_ITEMS.filter((item) =>
    item.roles.includes(role)
  );

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="hhs-admin-shell">
      {/* Mobile Top Bar */}
      <div className="hhs-admin-mobile-bar">
        <Link to={homePath} className="hhs-admin-mobile-brand">
          <span className="hhs-admin-logo-box">HHS</span>
          <span>Control Centre</span>
        </Link>

        <button
          type="button"
          aria-label={mobileOpen ? "Close sidebar menu" : "Open sidebar menu"}
          aria-expanded={mobileOpen}
          className="hhs-admin-mobile-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Black Sidebar */}
      <aside className={`hhs-admin-sidebar${mobileOpen ? " is-open" : ""}`}>
        <div className="hhs-admin-sidebar-top">
          <Link to={homePath} className="hhs-admin-brand" onClick={() => setMobileOpen(false)}>
            <span className="hhs-admin-logo-box">HHS</span>
            <div>
              <strong>Control Centre</strong>
              <small>Hogenakkal Home Stays</small>
            </div>
          </Link>

          <nav aria-label="Main menu" className="hhs-admin-nav">
            {navItems.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path !== "/super-admin" &&
                  item.path !== "/finance" &&
                  location.pathname.startsWith(item.path));

              const count = badgeCounts[item.path];

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? "page" : undefined}
                  className={`hhs-admin-nav-link${isActive ? " is-active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="hhs-admin-nav-label">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span>{item.title}</span>
                  </span>
                  {count > 0 && (
                    <span className="hhs-admin-nav-count">{count}</span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hhs-admin-sidebar-footer">
          <div className="hhs-admin-user-mini">
            <div className="hhs-admin-mini-avatar">
              {getInitials(user?.fullName)}
            </div>
            <div>
              <strong>{user?.fullName || "Administrator"}</strong>
              <small>Dashboard</small>
            </div>
          </div>

          <button type="button" onClick={handleLogout}>
            <span className="material-symbols-outlined" aria-hidden="true">
              logout
            </span>
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main White Workspace */}
      <div className="hhs-admin-workspace">{children}</div>
    </div>
  );
}

export default AdminShell;
