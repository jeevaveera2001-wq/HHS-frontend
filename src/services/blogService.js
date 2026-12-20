import apiClient from "./apiClient";

const BLOGS_URL = "/blogs";

export const getBlogErrorMessage = (error) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong while processing blog data."
  );
};

/* =====================================
   Public blog APIs
===================================== */

export const getPublicBlogs = async (params = {}) => {
  const response = await apiClient.get(BLOGS_URL, { params });
  return response.data;
};

export const getPublicBlogBySlug = async (slugOrId) => {
  const response = await apiClient.get(`${BLOGS_URL}/${slugOrId}`);
  return response.data;
};

/* =====================================
   Staff / Admin blog management APIs
===================================== */

export const getManagedBlogs = async (params = {}) => {
  const response = await apiClient.get(`${BLOGS_URL}/manage/all`, { params });
  return response.data;
};

export const createManualBlog = async (payload) => {
  const response = await apiClient.post(`${BLOGS_URL}/manage`, payload);
  return response.data;
};

export const updateManagedBlog = async (id, payload) => {
  const response = await apiClient.patch(`${BLOGS_URL}/manage/${id}`, payload);
  return response.data;
};

export const deleteManagedBlog = async (id) => {
  const response = await apiClient.delete(`${BLOGS_URL}/manage/${id}`);
  return response.data;
};

export const generateAiBlog = async (payload) => {
  const response = await apiClient.post(
    `${BLOGS_URL}/manage/ai-generate`,
    payload
  );
  return response.data;
};

export const getBlogAutomationSettings = async () => {
  const response = await apiClient.get(`${BLOGS_URL}/manage/automation`);
  return response.data;
};

export const updateBlogAutomationSettings = async (payload) => {
  const response = await apiClient.put(`${BLOGS_URL}/manage/automation`, payload);
  return response.data;
};

export const runBlogAutomationNow = async () => {
  const response = await apiClient.post(
    `${BLOGS_URL}/manage/automation/run-now`
  );
  return response.data;
};

export const cleanupOldAiBlogs = async () => {
  const response = await apiClient.delete(`${BLOGS_URL}/manage/cleanup-ai`);
  return response.data;
};
