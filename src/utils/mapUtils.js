const buildLocationQuery = (location, propertyTitle = "") => {
  const parts = [
    String(propertyTitle || "").trim(),
    location?.address,
    location?.city || "Hogenakkal",
    location?.district || "Dharmapuri",
    location?.state || "Tamil Nadu",
  ].filter(Boolean);

  return parts.join(", ") || "Hogenakkal, Tamil Nadu";
};

/**
 * Constructs a direct Google Maps URL showing the property name and location
 * (falling back to coordinates if no name/address is available).
 */
export const getGoogleMapsUrl = (location, propertyTitle = "") => {
  const trimmedTitle = String(propertyTitle || "").trim();
  if (trimmedTitle) {
    const query = [
      trimmedTitle,
      location?.city || "Hogenakkal",
      location?.state || "Tamil Nadu",
    ]
      .filter(Boolean)
      .join(", ");
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  const coords = location?.coordinates;
  const lat = coords?.lat ?? coords?.latitude;
  const lng = coords?.lng ?? coords?.longitude;

  if (lat !== undefined && lat !== null && lng !== undefined && lng !== null) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    buildLocationQuery(location)
  )}`;
};

/**
 * Constructs a Google Maps Directions URL with the property name and location.
 */
export const getGoogleMapsDirectionsUrl = (location, propertyTitle = "") => {
  const trimmedTitle = String(propertyTitle || "").trim();
  if (trimmedTitle) {
    const destination = [
      trimmedTitle,
      location?.address,
      location?.city || "Hogenakkal",
      location?.state || "Tamil Nadu",
    ]
      .filter(Boolean)
      .join(", ");
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
  }

  const coords = location?.coordinates;
  const lat = coords?.lat ?? coords?.latitude;
  const lng = coords?.lng ?? coords?.longitude;

  if (lat !== undefined && lat !== null && lng !== undefined && lng !== null) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  }

  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    buildLocationQuery(location)
  )}`;
};

/**
 * Builds a Google Maps Satellite View embed iframe URL based on owner's pin.
 */
export const getEmbedMapUrl = (location) => {
  const coords = location?.coordinates;
  const lat = Number(coords?.lat ?? coords?.latitude);
  const lng = Number(coords?.lng ?? coords?.longitude);

  if (Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0)) {
    return `https://maps.google.com/maps?q=${lat},${lng}&t=k&z=16&output=embed`;
  }

  const queryAddress = [
    location?.address,
    location?.city,
    location?.district,
    location?.state,
  ]
    .filter(Boolean)
    .join(", ");

  return `https://maps.google.com/maps?q=${encodeURIComponent(
    queryAddress || "Hogenakkal, Tamil Nadu"
  )}&t=k&z=16&output=embed`;
};