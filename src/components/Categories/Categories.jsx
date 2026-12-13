import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProperties } from "../../services/propertyService";
import "./Categories.css";

const BASE_CATEGORIES = [
  {
    title: "Luxury Homestays",
    matchTypes: ["homestay"],
    queryType: "Homestay",
    image:
      "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=900",
    category: "homestay",
    label: "Homestays",
  },
  {
    title: "Premium Resorts",
    matchTypes: ["resort"],
    queryType: "Resort",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
    category: "resort",
    label: "Resorts",
  },
  {
    title: "Hotels & Lodges",
    matchTypes: ["hotel", "guest house"],
    queryType: "Hotel",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900",
    category: "hotel",
    label: "Hotels & Stays",
  },
  {
    title: "River View Cottages",
    matchTypes: ["cottage", "villa"],
    queryType: "Cottage",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    category: "cottage",
    label: "Cottages & Villas",
  },
];

function Categories() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    let active = true;
    getProperties({ limit: 100 })
      .then((res) => {
        if (!active) return;
        const list =
          res?.properties || res?.data?.properties || res?.data || [];
        const nextCounts = {};
        BASE_CATEGORIES.forEach((cat) => {
          nextCounts[cat.category] = Array.isArray(list)
            ? list.filter((p) =>
                cat.matchTypes.includes(
                  String(p?.propertyType || "").toLowerCase()
                )
              ).length
            : 0;
        });
        setCounts(nextCounts);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleCategoryClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="categories-section">
      <div className="categories-container">
        <div className="categories-heading">
          <span>Find Your Perfect Stay</span>
          <h2>Explore by Category</h2>

          <p>
            Discover handpicked stays designed for every kind of
            traveller.
          </p>
        </div>

        <div className="categories-grid">
          {BASE_CATEGORIES.map((category) => {
            const count = counts[category.category];
            const countText =
              typeof count === "number"
                ? `${count} ${count === 1 ? "Property" : "Properties"}`
                : category.label;

            return (
              <Link
                key={category.title}
                to={`/explore?propertyType=${encodeURIComponent(
                  category.queryType
                )}`}
                className="category-card"
                onClick={handleCategoryClick}
                aria-label={`Explore ${category.title}`}
              >
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                />

                <div className="category-overlay" />

                <div className="category-content">
                  <span>{countText}</span>
                  <h3>{category.title}</h3>
                  <p>Explore stays →</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Categories;
