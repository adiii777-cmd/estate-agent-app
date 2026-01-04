export function filterProperties(properties, filters) {
  const type = filters.type || "";
  const postcode = (filters.postcode || "").trim().toUpperCase();

  const minPrice =
    filters.minPrice === "" || filters.minPrice == null ? null : Number(filters.minPrice);
  const maxPrice =
    filters.maxPrice === "" || filters.maxPrice == null ? null : Number(filters.maxPrice);

  const minBeds =
    filters.minBeds === "" || filters.minBeds == null ? null : Number(filters.minBeds);
  const maxBeds =
    filters.maxBeds === "" || filters.maxBeds == null ? null : Number(filters.maxBeds);

  const after = filters.after || null;
  const before = filters.before || null;

  return (properties || []).filter((p) => {
    // ✅ Type filter (works for House/Flat/Bungalow/Apartment)
    if (type && p.type !== type) return false;

    // ✅ Postcode filter
    if (postcode && !(p.postcode || "").toUpperCase().startsWith(postcode)) return false;

    // ✅ Price filter
    if (minPrice !== null && Number(p.price) < minPrice) return false;
    if (maxPrice !== null && Number(p.price) > maxPrice) return false;

    // ✅ Bedrooms filter
    if (minBeds !== null && Number(p.bedrooms) < minBeds) return false;
    if (maxBeds !== null && Number(p.bedrooms) > maxBeds) return false;

    // ✅ Date filter
    if (after && new Date(p.dateAdded) < after) return false;
    if (before && new Date(p.dateAdded) > before) return false;

    return true;
  });
}
