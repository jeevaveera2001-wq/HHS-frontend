import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaHome,
  FaSearch,
} from "react-icons/fa";
import hogenakkalFallsImg from "../../assets/images/hogenakkal-falls.jpg";
import "./Hero.css";

const QUICK_STAY_TYPES = [
  { label: "All Stays", value: "" },
  { label: "Homestays", value: "Homestay" },
  { label: "Resorts", value: "Resort" },
  { label: "Hotels", value: "Hotel" },
  { label: "Cottages", value: "Cottage" },
  { label: "Guest Houses", value: "Guest House" },
];

function Hero() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("Hogenakkal");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [stayType, setStayType] = useState("");

  const handleSearch = (e, overrideType) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams();
    const activeType = overrideType !== undefined ? overrideType : stayType;

    if (location.trim()) params.append("search", location.trim());
    if (activeType) params.append("propertyType", activeType);
    if (checkIn) params.append("checkIn", checkIn);
    if (checkOut) params.append("checkOut", checkOut);
    if (guests) params.append("guests", guests);

    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section className="hero">
      <div
        className="hero-falls-bg"
        style={{ backgroundImage: `url(${hogenakkalFallsImg})` }}
        aria-hidden="true"
      />
      <div className="hero-falls-stream" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-content">
          <motion.span
            className="hero-badge"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Kaveri River &amp; Hogenakkal Falls • Direct Stay Search
          </motion.span>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            Stay Steps Away from <span>Hogenakkal Falls</span>
          </motion.h1>

          <motion.p
            className="hero-text"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.65 }}
          >
            Discover verified riverside resorts, cottages, hotels, and
            homestays along the Kaveri River with instant search and booking.
          </motion.p>

          <motion.form
            className="hero-search-card"
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.65 }}
          >
            <div className="hero-search-grid">
              <div className="hero-search-field">
                <FaMapMarkerAlt className="hero-search-icon" />
                <div>
                  <label htmlFor="hero-location">Location or Stay</label>
                  <input
                    id="hero-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Hogenakkal, Oottamalai..."
                  />
                </div>
              </div>

              <div className="hero-search-field">
                <FaCalendarAlt className="hero-search-icon" />
                <div>
                  <label htmlFor="hero-checkin">Check In</label>
                  <input
                    id="hero-checkin"
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
              </div>

              <div className="hero-search-field">
                <FaCalendarAlt className="hero-search-icon" />
                <div>
                  <label htmlFor="hero-checkout">Check Out</label>
                  <input
                    id="hero-checkout"
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
              </div>

              <div className="hero-search-field">
                <FaUsers className="hero-search-icon" />
                <div>
                  <label htmlFor="hero-guests">Guests</label>
                  <input
                    id="hero-guests"
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  />
                </div>
              </div>

              <div className="hero-search-field">
                <FaHome className="hero-search-icon" />
                <div>
                  <label htmlFor="hero-staytype">Stay Type</label>
                  <select
                    id="hero-staytype"
                    value={stayType}
                    onChange={(e) => setStayType(e.target.value)}
                  >
                    <option value="">All Stays</option>
                    <option value="Homestay">Homestay</option>
                    <option value="Resort">Resort</option>
                    <option value="Hotel">Hotel</option>
                    <option value="Cottage">Cottage</option>
                    <option value="Guest House">Guest House</option>
                  </select>
                </div>
              </div>

              <button className="hero-search-btn" type="submit">
                <FaSearch />
                <span>Search Stays</span>
              </button>
            </div>

            <div className="hero-quick-chips">
              {QUICK_STAY_TYPES.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={`hero-chip ${stayType === item.value ? "active" : ""}`}
                  onClick={() => {
                    setStayType(item.value);
                    handleSearch(null, item.value);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Hero;
