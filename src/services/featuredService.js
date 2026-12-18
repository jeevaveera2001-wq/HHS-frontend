import apiClient from "./apiClient";

const FEATURED_URL = "/featured";

export const getFeaturedErrorMessage = (error) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong while processing featured property details."
  );
};

export const getFeaturedSettings = async () => {
  const response = await apiClient.get(`${FEATURED_URL}/settings`);
  return response.data;
};

export const updateFeaturedSettings = async (payload) => {
  const response = await apiClient.put(`${FEATURED_URL}/settings`, payload);
  return response.data;
};

export const createFeaturedOrder = async (propertyId) => {
  const response = await apiClient.post(`${FEATURED_URL}/create-order`, {
    propertyId,
  });
  return response.data;
};

export const verifyFeaturedPayment = async (payload) => {
  const response = await apiClient.post(
    `${FEATURED_URL}/verify-payment`,
    payload
  );
  return response.data;
};

export const getManagedFeaturedProperties = async (params = {}) => {
  const response = await apiClient.get(`${FEATURED_URL}/manage/properties`, {
    params,
  });
  return response.data;
};

export const updateManagedFeaturedProperty = async (propertyId, payload) => {
  const response = await apiClient.patch(
    `${FEATURED_URL}/manage/${propertyId}`,
    payload
  );
  return response.data;
};
