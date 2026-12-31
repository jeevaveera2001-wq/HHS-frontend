/**
 * Constructs a direct Google Maps URL using coordinates or fallback address.
 */
export const getGoogleMapsUrl = (location) => {
  const coords = location?.coordinates;
  const lat = coords?.lat ?? coords?.latitude;
  const lng = coords?.lng ?? coords?.longitude;

  if (lat !== undefined && lat !== null && lng !== undefined && lng !== null) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }

  const queryAddress = [
    location?.address,
    location?.city,
    location?.district,
    location?.state,
  ]
    .filter(Boolean)
    .join(", ");

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    queryAddress || "Hogenakkal, Tamil Nadu"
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