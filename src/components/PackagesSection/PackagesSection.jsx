import { Link } from "react-router-dom";
import { FaUtensils, FaBed, FaWater, FaTicketAlt } from "react-icons/fa";
import "./PackagesSection.css";

const PACKAGE_HIGHLIGHTS = [
  {
    icon: <FaBed aria-hidden="true" />,
    title: "Verified Stay",
    desc: "Handpicked riverside homestays, cottages, and resorts.",
  },
  {
    icon: <FaUtensils aria-hidden="true" />,
    title: "Local Food",
    desc: "Authentic Hogenakkal fish fry & home-cooked Tamil meals.",
  },
  {
    icon: <FaWater aria-hidden="true" />,
    title: "Coracle & Falls",
    desc: "Guided Parisal boating and scenic Kaveri falls access.",
  },
  {
    icon: <FaTicketAlt aria-hidden="true" />,
    title: "Crocodile Park & Tickets",
    desc: "Bundled Crocodile Park visit & online entry tickets.",
  },
];

function PackagesSection() {
  return (
    <section className="packages-section" aria-labelledby="packages-title">
      <div className="packages-container">
        <div className="packages-header">
          <span className="packages-badge">Exciting Updates Coming Soon</span>
          <h2 id="packages-title">All-Inclusive Hogenakkal Packages</h2>
          <p>
            Curated stay bundles combining accommodation, local food, coracle
            boating, Crocodile Park visits, and online entry tickets—launching
            soon on Hogenakkal Home Stays.
          </p>
        </div>

        <div className="packages-grid">
          {PACKAGE_HIGHLIGHTS.map((item) => (
            <article key={item.title} className="package-card">
              <div className="package-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>

        <div className="packages-footer">
          <Link to="/explore" className="packages-cta">
            Browse Stays While Packages Launch →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PackagesSection;
