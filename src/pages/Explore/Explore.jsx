import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getProperties,
  getPropertyApiErrorMessage,
} from "../../services/propertyService";
import usePropertyRealtime from "../../hooks/usePropertyRealtime";
import CardImageDots from "../../components/CardImageDots/CardImageDots";
import "./Explore.css";

const PROPERTY_TYPES = [
  "Homestay",
  "Hotel",
  "Resort",
  "Villa",
  "Cottage",
  "Guest House",
];

const VALID_OFFERS = [
  "family-vacation",
  "group-company-outing",
  "couple-retreat",
];

const MOBILE_PAGE_SIZE = 10;
const DESKTOP_PAGE_SIZE = 16;

const getExplorePageSize = () =>
  typeof window !== "undefined" && window.innerWidth <= 768
    ? MOBILE_PAGE_SIZE
    : DESKTOP_PAGE_SIZE;

const getCoverImage = (property) => {
  if (!Array.isArray(property?.images) || property.images.length === 0) {
    return "";
  }
  const coverImage = property.images.find((image) => image.isCover);
  return coverImage?.url || property.images[0]?.url || "";
};

const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);
};

const formatRating = (rating) => {
  const numericRating = Number(rating);
  return Number.isFinite(numericRating) ? numericRating.toFixed(1) : "0.0";
};

function Explore() {
  const [searchParams] = useSearchParams();

  const requestedOfferCode = String(searchParams.get("offer") || "")
    .trim()
    .toLowerCase();

  const offerCode = VALID_OFFERS.includes(requestedOfferCode)
    ? requestedOfferCode
    : "";

  const rawPropertyType = String(searchParams.get("propertyType") || "").trim();
  const normalizedPropertyType =
    PROPERTY_TYPES.find(
      (type) => type.toLowerCase() === rawPropertyType.toLowerCase()
    ) || rawPropertyType;

  // Initialize filters directly from the URL parameters passed by the SearchBar
  const initialFilters = {
    search: searchParams.get("search") || "",
    propertyType: normalizedPropertyType,
    priceRange: searchParams.get("priceRange") || "", 
    sort: searchParams.get("sort") || "nearby",
    guests: searchParams.get("guests") || "",     // Hidden filter from SearchBar
    checkIn: searchParams.get("checkIn") || "",   // Hidden filter from SearchBar
    checkOut: searchParams.get("checkOut") || "", // Hidden filter from SearchBar
  };

  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(getExplorePageSize);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProperties, setTotalProperties] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const nextPageSize = getExplorePageSize();
      setPageSize((prev) => {
        if (prev !== nextPageSize) {
          setCurrentPage(1);
        }
        return nextPageSize;
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getPropertyPath = (propertyId) => {
    const query = offerCode ? `?offer=${encodeURIComponent(offerCode)}` : "";
    return `/property/${propertyId}${query}`;
  };

  const loadProperties = useCallback(
    async (showLoader = true) => {
      try {
        if (showLoader) {
          setLoading(true);
        }
        setError("");

        const data = await getProperties({
          ...appliedFilters,
          page: currentPage,
          limit: pageSize,
        });

        const responsePagination = data?.pagination || {};
        const responseTotalPages = Number(
          responsePagination.totalPages ?? data?.totalPages ?? 0
        );
        const responseTotalProperties = Number(
          responsePagination.totalProperties ??
            data?.totalProperties ??
            data?.count ??
            0
        );

        setProperties(Array.isArray(data?.properties) ? data.properties : []);
        setTotalPages(Math.max(responseTotalPages, 1));
        setTotalProperties(responseTotalProperties);
      } catch (requestError) {
        const message = getPropertyApiErrorMessage(
          requestError,
          "Unable to load properties."
        );
        setError(message);
        setProperties([]);
        setTotalPages(1);
        setTotalProperties(0);
        toast.error(message);
      } finally {
        if (showLoader) {
          setLoading(false);
        }
      }
    },
    [appliedFilters, currentPage, pageSize]
  );

  const handleRealtimePropertyChange = useCallback(() => {
    loadProperties(false);
  }, [loadProperties]);

  usePropertyRealtime(handleRealtimePropertyChange);

  useEffect(() => {
    loadProperties();
  }, [loadProperties]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSearch = (event) => {
    event.preventDefault();
    setCurrentPage(1);
    setAppliedFilters({
      ...filters,
      search: filters.search.trim(),
    });
  };

  const handleReset = () => {
    const emptyFilters = {
      search: "",
      propertyType: "",
      priceRange: "",
      sort: "nearby",
      guests: "",
      checkIn: "",
      checkOut: ""
    };
    setFilters(emptyFilters);
    setAppliedFilters(emptyFilters);
    setCurrentPage(1);
  };

  const changePage = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) {
      return;
    }
    setCurrentPage(nextPage);
    window.requestAnimationFrame(() => {
      document.getElementById("explore-results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <main className="explore-page">
      <section className="explore-hero">
        <div>
          <span className="explore-badge">Stay near Hogenakkal Falls</span>
          <h1>Find your perfect stay</h1>
          <p>
            Explore approved homestays, cottages, hotels and resorts around
            Hogenakkal.
          </p>
        </div>
      </section>

      <section className="explore-content">
        <form className="property-filters" onSubmit={handleSearch}>
          <div className="filter-field search-field">
            <label htmlFor="search">Property Name</label>
            <input
              id="search"
              name="search"
              type="search"
              value={filters.search}
              onChange={handleChange}
              placeholder="Property Name"
            />
          </div>

          <div className="filter-field">
            <label htmlFor="propertyType">Property type</label>
            <select
              id="propertyType"
              name="propertyType"
              aria-label="Property type"
              value={filters.propertyType}
              onChange={handleChange}
            >
              <option value="">Property Type: All</option>
              {PROPERTY_TYPES.map((propertyType) => (
                <option key={propertyType} value={propertyType}>
                  {propertyType}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="priceRange">Price range</label>
            <select
              id="priceRange"
              name="priceRange"
              aria-label="Price range"
              value={filters.priceRange}
              onChange={handleChange}
            >
              <option value="">Price Range: Any</option>
              <option value="priceLowToHigh">Low to High</option>
              <option value="priceHighToLow">High to Low</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="sort">Sort by</label>
            <select
              id="sort"
              name="sort"
              aria-label="Sort by"
              value={filters.sort}
              onChange={handleChange}
            >
              <option value="nearby">Sort: Nearest to Hogenakkal</option>
              <option value="newest">Newest</option>
              <option value="topRated">Top rated</option>
              <option value="luxeriest">Luxeriest</option>
            </select>
          </div>

          <div className="filter-actions">
            <button className="search-button" type="submit">
              Search stays
            </button>
            <button
              className="reset-button"
              type="button"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </form>

        <div className="explore-results-heading" id="explore-results">
          <div>
            <span className="results-eyebrow">Approved stays</span>
            <h2>Available properties</h2>
            <p>
              {totalProperties} {totalProperties === 1 ? "stay" : "stays"} found
            </p>
          </div>

          {!loading && totalProperties > 0 && (
            <span className="results-page-count">
              Page {currentPage} of {totalPages}
            </span>
          )}
        </div>

        {loading ? (
          <div className="properties-loading">
            <div className="loading-spinner" />
            <p>Finding the best stays for you...</p>
          </div>
        ) : error ? (
          <div className="properties-empty properties-error">
            <div className="empty-icon">!</div>
            <h2>Unable to load properties</h2>
            <p>{error}</p>
            <button type="button" onClick={() => loadProperties()}>
              Try again
            </button>
          </div>
        ) : properties.length === 0 ? (
          <div className="properties-empty">
            <div className="empty-icon">⌂</div>
            <h2>No properties found</h2>
            <p>Try changing your search, price or guest filters.</p>
            <button type="button" onClick={handleReset}>
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="properties-grid">
              {properties.map((property) => {
                const coverImage = getCoverImage(property);
                const propertyPath = getPropertyPath(property._id);

                return (
                  <article className="explore-property-card" key={property._id}>
                    <Link
                      className="property-image-wrapper"
                      to={propertyPath}
                      aria-label={`View ${property.title}`}
                    >
                      <CardImageDots
                        images={property.images}
                        fallbackImage={coverImage}
                        alt={property.title}
                        propertyType={property.propertyType}
                        isFeatured={Boolean(property.isFeatured)}
                      />
                    </Link>

                    <div className="property-card-body">
                      <h3>
                        <Link to={propertyPath}>{property.title}</Link>
                      </h3>

                      <div className="explore-card-row">
                        <div className="property-price">
                          <strong>
                            {formatPrice(property.pricePerNight)}
                          </strong>
                        </div>

                        <Link className="view-property-button" to={propertyPath}>
                          View Property
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {totalPages > 1 && (
              <nav className="property-pagination" aria-label="Property pages">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => changePage(currentPage - 1)}
                >
                  Previous
                </button>

                <div className="property-pagination-numbers">
                  {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                    (pageNumber) => (
                      <button
                        key={pageNumber}
                        type="button"
                        className={`property-page-number${
                          pageNumber === currentPage ? " is-active" : ""
                        }`}
                        aria-current={
                          pageNumber === currentPage ? "page" : undefined
                        }
                        onClick={() => changePage(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    )
                  )}
                </div>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => changePage(currentPage + 1)}
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default Explore;