import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import BrandLogo from "../BrandLogo/BrandLogo";
import "./OwnerTopBar.css";

const OWNER_SECTIONS = [
  { label: "Dashboard", path: "/owner" },
  { label: "Add Property", path: "/add-property" },
  { label: "My Properties", path: "/owner/properties" },
  { label: "Property Bookings", path: "/owner/bookings" },
  { label: "Guest Reviews", path: "/owner/reviews" },
  { label: "Payout Settings", path: "/owner/payout-settings" },
  { label: "Profile", path: "/profile" },
];

function OwnerTopBar({ alwaysShow = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header
      className={`hhs-owner-topbar${alwaysShow ? " is-always-visible" : ""}`}
    >
      <Link to="/owner" className="hhs-owner-topbar-brand">
        <BrandLogo to={null} variant="sidebar" className="hhs-owner-topbar-logo" />
        <div>
          <strong>Owner Centre</strong>
          <small>{user?.fullName || "Property Owner"}</small>
        </div>
      </Link>

      <div className="hhs-owner-menu-wrap" ref={menuRef}>
        <button
          type="button"
          className="hhs-owner-menu-btn"
          aria-label={menuOpen ? "Close dashboard menu" : "Open dashboard menu"}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>Menu</span>
          {menuOpen ? (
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

        {menuOpen && (
          <nav className="hhs-owner-dropdown" role="menu" aria-label="Owner dashboard sections">
            {OWNER_SECTIONS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  role="menuitem"
                  className={`hhs-owner-dropdown-item${isActive ? " is-active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}

            <button
              type="button"
              role="menuitem"
              className="hhs-owner-dropdown-logout"
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}

export default OwnerTopBar;
