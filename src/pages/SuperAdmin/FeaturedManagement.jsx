import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";
import {
  getFeaturedErrorMessage,
  getManagedFeaturedProperties,
  updateFeaturedSettings,
  updateManagedFeaturedProperty,
} from "../../services/featuredService";
import "./FeaturedManagement.css";

function FeaturedManagement() {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === "super_admin";

  const [properties, setProperties] = useState([]);
  const [stats, setStats] = useState({
    activeFeatured: 0,
    pendingRequests: 0,
    paidCount: 0,
    totalRevenueINR: 0,
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const [pricingForm, setPricingForm] = useState({
    priceINR: 199,
    billingPeriodDays: 30,
    planName: "Monthly Featured Plan",
    description:
      "Boost your property to the Featured Properties section at the top of search and homepage.",
    enabled: true,
  });
  const [savingPrice, setSavingPrice] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getManagedFeaturedProperties({
        filter,
        search: search.trim() || undefined,
      });

      setProperties(Array.isArray(data?.properties) ? data.properties : []);
      setStats(
        data?.statistics || {
          activeFeatured: 0,
          pendingRequests: 0,
          paidCount: 0,
          totalRevenueINR: 0,
        }
      );

      if (data?.settings) {
        setPricingForm({
          priceINR: data.settings.priceINR ?? 199,
          billingPeriodDays: data.settings.billingPeriodDays ?? 30,
          planName: data.settings.planName || "Monthly Featured Plan",
          description: data.settings.description || "",
          enabled: Boolean(data.settings.enabled),
        });
      }
    } catch (error) {
      toast.error(getFeaturedErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [filter, search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSavePricing = async (e) => {
    e.preventDefault();
    if (!isSuperAdmin) return;

    try {
      setSavingPrice(true);
      const data = await updateFeaturedSettings({
        priceINR: Number(pricingForm.priceINR),
        billingPeriodDays: Number(pricingForm.billingPeriodDays),
        planName: pricingForm.planName,
        description: pricingForm.description,
        enabled: pricingForm.enabled,
      });
      toast.success(data?.message || "Featured pricing updated.");
      await loadData();
    } catch (error) {
      toast.error(getFeaturedErrorMessage(error));
    } finally {
      setSavingPrice(false);
    }
  };

  const handleAction = async (propertyId, action) => {
    try {
      setUpdatingId(propertyId);
      const data = await updateManagedFeaturedProperty(propertyId, { action });
      toast.success(data?.message || "Featured status updated.");
      await loadData();
    } catch (error) {
      toast.error(getFeaturedErrorMessage(error));
    } finally {
      setUpdatingId("");
    }
  };

  return (
    <div className="hhs-featured-admin">
      <header className="hhs-featured-header">
        <div>
          <span className="hhs-featured-eyebrow">
            FEATURED PROPERTIES &amp; PRICING CONTROL ·{" "}
            {user?.role?.replace(/_/g, " ").toUpperCase()}
          </span>
          <h1>Featured Properties</h1>
          <p>
            Configure the featured listing fee, track Razorpay payments, and see
            every property owner requesting or holding a featured spot.
          </p>
        </div>
      </header>

      {/* Summary Stats */}
      <section className="hhs-featured-stats">
        <div className="hhs-featured-stat">
          <span>Current Plan Price</span>
          <strong>
            ₹{pricingForm.priceINR} / {pricingForm.billingPeriodDays}d
          </strong>
        </div>
        <div className="hhs-featured-stat">
          <span>Active Featured</span>
          <strong>{stats.activeFeatured}</strong>
        </div>
        <div className="hhs-featured-stat">
          <span>Pending Requests</span>
          <strong>{stats.pendingRequests}</strong>
        </div>
        <div className="hhs-featured-stat">
          <span>Paid Listings</span>
          <strong>{stats.paidCount}</strong>
        </div>
        <div className="hhs-featured-stat">
          <span>Featured Revenue</span>
          <strong>₹{Number(stats.totalRevenueINR || 0).toLocaleString("en-IN")}</strong>
        </div>
      </section>

      {/* Super Admin Pricing Control */}
      <section className="hhs-featured-panel">
        <div className="hhs-featured-panel-head">
          <div>
            <h2>Super Admin Featured Price Settings</h2>
            <p>
              {isSuperAdmin
                ? "Change the featured listing price anytime. Owners will immediately see and pay this updated amount via Razorpay."
                : "Live featured listing pricing configured by Super Admin (read-only for your role)."}
            </p>
          </div>
          <span
            className={`hhs-featured-pill ${
              pricingForm.enabled ? "is-active" : "is-paused"
            }`}
          >
            {pricingForm.enabled ? "Paid Featuring Active" : "Paused"}
          </span>
        </div>

        <form className="hhs-featured-pricing-form" onSubmit={handleSavePricing}>
          <div className="hhs-featured-grid-3">
            <label>
              <span>Featured Price (₹ INR)</span>
              <input
                type="number"
                min={1}
                required
                disabled={!isSuperAdmin}
                value={pricingForm.priceINR}
                onChange={(e) =>
                  setPricingForm((prev) => ({
                    ...prev,
                    priceINR: e.target.value,
                  }))
                }
              />
            </label>

            <label>
              <span>Duration (Days)</span>
              <input
                type="number"
                min={1}
                max={365}
                required
                disabled={!isSuperAdmin}
                value={pricingForm.billingPeriodDays}
                onChange={(e) =>
                  setPricingForm((prev) => ({
                    ...prev,
                    billingPeriodDays: e.target.value,
                  }))
                }
              />
            </label>

            <label>
              <span>Plan Name</span>
              <input
                type="text"
                required
                disabled={!isSuperAdmin}
                value={pricingForm.planName}
                onChange={(e) =>
                  setPricingForm((prev) => ({
                    ...prev,
                    planName: e.target.value,
                  }))
                }
              />
            </label>
          </div>

          <label>
            <span>Plan Description (Shown to Owners)</span>
            <input
              type="text"
              disabled={!isSuperAdmin}
              value={pricingForm.description}
              onChange={(e) =>
                setPricingForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
            />
          </label>

          <div className="hhs-featured-pricing-footer">
            <label className="hhs-featured-checkbox">
              <input
                type="checkbox"
                disabled={!isSuperAdmin}
                checked={pricingForm.enabled}
                onChange={(e) =>
                  setPricingForm((prev) => ({
                    ...prev,
                    enabled: e.target.checked,
                  }))
                }
              />
              <span>Enable paid featured property checkout for owners</span>
            </label>

            {isSuperAdmin && (
              <button
                type="submit"
                className="hhs-featured-save-btn"
                disabled={savingPrice}
              >
                {savingPrice ? "Saving..." : "Update Featured Price"}
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Requests & Active Featured Listings */}
      <section className="hhs-featured-panel">
        <div className="hhs-featured-toolbar">
          <h2>Owner Requests &amp; Featured Properties ({properties.length})</h2>
          <div className="hhs-featured-filters">
            <input
              type="search"
              placeholder="Search property, owner name, phone, payment ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All Requests &amp; Featured</option>
              <option value="pending">Pending Requests</option>
              <option value="active">Active Featured</option>
              <option value="paid">Paid via Razorpay</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="hhs-featured-empty">Loading featured properties...</p>
        ) : properties.length === 0 ? (
          <p className="hhs-featured-empty">
            No featured property requests or active featured listings yet.
          </p>
        ) : (
          <div className="hhs-featured-table-wrap">
            <table className="hhs-featured-table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Requesting Owner</th>
                  <th>Payment</th>
                  <th>Featured Status</th>
                  <th>Requested / Expires</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((property) => {
                  const reqInfo = property.featuredRequest || {};
                  const payStatus = reqInfo.paymentStatus || "unpaid";
                  const reqStatus = reqInfo.status || "none";
                  const isBusy = updatingId === property._id;

                  return (
                    <tr key={property._id}>
                      <td>
                        <strong>{property.title || "Untitled Property"}</strong>
                        <small>{property.city || "Hogenakkal"}</small>
                      </td>
                      <td>
                        <strong>{property.owner?.fullName || "Owner"}</strong>
                        <small>{property.owner?.email || "—"}</small>
                        {property.owner?.phone && (
                          <small>{property.owner.phone}</small>
                        )}
                      </td>
                      <td>
                        <span className={`hhs-fbadge pay-${payStatus}`}>
                          {payStatus}
                        </span>
                        <small>
                          {reqInfo.paidAmount
                            ? `₹${reqInfo.paidAmount}`
                            : reqInfo.monthlyFee
                            ? `₹${reqInfo.monthlyFee} due`
                            : "—"}
                        </small>
                        {reqInfo.razorpayPaymentId && (
                          <small>{reqInfo.razorpayPaymentId}</small>
                        )}
                      </td>
                      <td>
                        <span
                          className={`hhs-fbadge ${
                            property.isFeatured ? "is-live" : `req-${reqStatus}`
                          }`}
                        >
                          {property.isFeatured ? "★ Featured" : reqStatus}
                        </span>
                      </td>
                      <td>
                        <small>
                          Req:{" "}
                          {reqInfo.requestedAt
                            ? new Date(reqInfo.requestedAt).toLocaleDateString(
                                "en-IN"
                              )
                            : "—"}
                        </small>
                        <small>
                          Exp:{" "}
                          {reqInfo.expiresAt
                            ? new Date(reqInfo.expiresAt).toLocaleDateString(
                                "en-IN"
                              )
                            : "—"}
                        </small>
                      </td>
                      <td>
                        <div className="hhs-featured-actions">
                          {!property.isFeatured && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                handleAction(property._id, "approve")
                              }
                            >
                              Approve
                            </button>
                          )}
                          {reqStatus === "pending" && !property.isFeatured && (
                            <button
                              type="button"
                              className="is-danger"
                              disabled={isBusy}
                              onClick={() =>
                                handleAction(property._id, "reject")
                              }
                            >
                              Reject
                            </button>
                          )}
                          {property.isFeatured && (
                            <button
                              type="button"
                              className="is-danger"
                              disabled={isBusy}
                              onClick={() =>
                                handleAction(property._id, "remove")
                              }
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default FeaturedManagement;
