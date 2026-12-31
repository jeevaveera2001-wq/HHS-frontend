import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import { isStaffOrAdminRole } from "../../utils/getDashboardPath";

import BrandLogo from "../BrandLogo/BrandLogo";

import "./Navbar.css";

const dashboardRoutes = {
  super_admin: "/super-admin",
  operations_manager: "/super-admin",
  property_admin: "/property-admin",
  booking_manager: "/booking-admin",
  finance_manager: "/finance",
  support: "/support",
  owner: "/owner",
  customer: "/dashboard",
};

function Navbar({ mobileOnly = false }) {
  const navigate = useNavigate();

  const location = useLocation();

  const profileMenuRef =
    useRef(null);

  const {
    user,
    logout,
  } = useAuth();

  const [
    open,
    setOpen,
  ] = useState(false);

  const displayName =
    user?.fullName ||
    user?.displayName ||
    user?.email ||
    "My Account";

  const role = user?.role;
  const isStaffOrAdmin = isStaffOrAdminRole(role);

  if (isStaffOrAdmin) {
    return null;
  }

  const dashboardPath =
    dashboardRoutes[role] ||
    "/dashboard";

  const canUseCustomerPages = [
    "customer",
    "owner",
  ].includes(role);

  const canAddProperty = [
    "owner",
    "super_admin",
    "property_admin",
    "operations_manager",
  ].includes(role);

  const isOwner = role === "owner";

  const propertiesRoute = isOwner
    ? "/owner/properties"
    : ["super_admin", "operations_manager"].includes(role)
    ? "/super-admin/properties"
    : role === "property_admin"
    ? "/property-admin"
    : null;

  const bookingsRoute = isOwner
    ? "/owner/bookings"
    : ["super_admin", "operations_manager"].includes(role)
    ? "/super-admin/bookings"
    : role === "booking_manager"
    ? "/booking-admin"
    : null;

  const closeMenu = () => {
    setOpen(false);
  };

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (
      event
    ) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(
          event.target
        )
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (
      event
    ) => {
      if (
        event.key === "Escape"
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  const handleLogout = () => {
    closeMenu();

    logout();

    navigate("/login", {
      replace: true,
    });
  };

  const isPropertyPage = location.pathname.startsWith("/property/");

  return (
    <>
      <nav
        className={`navbar${mobileOnly ? " navbar-mobile-only" : ""}${
          isStaffOrAdmin ? " navbar-staff-admin" : ""
        }${isPropertyPage ? " navbar-property-page" : ""}`}
      >
      <BrandLogo
        to="/"
        variant="navbar"
        onClick={closeMenu}
      />

      <div className="nav-links">
        <Link to="/">
          Home
        </Link>

        <Link to="/explore">
          Explore
        </Link>

        <Link to="/about">
          About
        </Link>

        <Link to="/contact">
          Contact
        </Link>

        <Link to="/blog">
          Blog
        </Link>
      </div>

      <div className="nav-actions">
        {user ? (
          <div
            className="profile-menu"
            ref={profileMenuRef}
          >
            <button
              className="profile-btn"
              type="button"
              aria-haspopup="menu"
              aria-expanded={open}
              aria-label="Open account menu"
              onClick={() => {
                setOpen(
                  (previous) =>
                    !previous
                );
              }}
            >
              {displayName}
            </button>

            {open && (
              <div
                className="dropdown"
                role="menu"
              >
                <Link
                  to={dashboardPath}
                  role="menuitem"
                  onClick={closeMenu}
                >
                  Dashboard
                </Link>

                {canAddProperty && (
                  <Link
                    to="/add-property"
                    role="menuitem"
                    onClick={closeMenu}
                  >
                    Add Property
                  </Link>
                )}

                {propertiesRoute && (
                  <Link
                    to={propertiesRoute}
                    role="menuitem"
                    onClick={closeMenu}
                  >
                    My Properties
                  </Link>
                )}

                {bookingsRoute && (
                  <Link
                    to={bookingsRoute}
                    role="menuitem"
                    onClick={closeMenu}
                  >
                    {isOwner
                      ? "Property Bookings"
                      : "Bookings"}
                  </Link>
                )}

                {canUseCustomerPages && (
                  <Link
                    to="/bookings"
                    role="menuitem"
                    onClick={closeMenu}
                  >
                    My Bookings
                  </Link>
                )}

                {canUseCustomerPages && (
                  <Link
                    to="/saved-properties"
                    role="menuitem"
                    onClick={closeMenu}
                  >
                    Saved Properties
                  </Link>
                )}

                <Link
                  to="/profile"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  Profile
                </Link>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link
              className="login-btn"
              to="/login"
            >
              Login
            </Link>

            <Link
              className="register-btn"
              to="/register"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>

    {/* Mobile Bottom Navigation (hidden on property details pages) */}
    {!location.pathname.startsWith("/property/") && (
      <div className="mobile-bottom-nav" aria-label="Mobile navigation">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Home
        </Link>
        <Link to="/explore" className={location.pathname === "/explore" ? "active" : ""}>
          Explore
        </Link>
        <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>
          About
        </Link>
        <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>
          Contact
        </Link>
        <Link to="/blog" className={location.pathname === "/blog" ? "active" : ""}>
          Blog
        </Link>
      </div>
    )}
    </>
  );
}

export default Navbar;