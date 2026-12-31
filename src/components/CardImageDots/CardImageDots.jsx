import { useState } from "react";
import "./CardImageDots.css";

function CardImageDots({
  images = [],
  fallbackImage = null,
  alt = "Property",
  propertyType = "Stay",
  isFeatured = false,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const imageList =
    Array.isArray(images) && images.length > 0
      ? images.map((img) => (typeof img === "string" ? img : img?.url)).filter(Boolean)
      : fallbackImage
      ? [fallbackImage]
      : [];

  const total = imageList.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches?.[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null || total <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX;
    const diff = touchStartX - endX;
    if (diff > 30) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % total);
    } else if (diff < -30) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + total) % total);
    }
    setTouchStartX(null);
  };

  return (
    <div
      className="hhs-card-media-box"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {total > 0 ? (
        <img
          src={imageList[safeIndex]}
          alt={`${alt} (${safeIndex + 1} of ${total})`}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="hhs-card-placeholder">
          <strong>HHS</strong>
          <span>Property image coming soon</span>
        </div>
      )}

      <div className="hhs-card-overlay" />

      <span className="hhs-card-type-pill">{propertyType || "Stay"}</span>

      {isFeatured && <span className="hhs-card-featured-pill">★ Featured</span>}

      {total >= 1 && (
        <div className="hhs-card-dots" role="tablist" aria-label="Property photos">
          {imageList.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Photo ${idx + 1} of ${total}`}
              className={`hhs-card-dot${idx === safeIndex ? " is-active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setActiveIndex(idx);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CardImageDots;
