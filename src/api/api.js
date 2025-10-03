import axios from "axios";

const API_BASE = "http://localhost:4000/api"; // <-- change to 4000

export const uploadFile = async (file, country, erp) => {
  const formData = new FormData();
  formData.append("file", file);
  if (country) formData.append("country", country);
  if (erp) formData.append("erp", erp);

  const res = await axios.post(`${API_BASE}/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data; // { uploadId, preview }
};

export const analyzeUpload = async (uploadId, questionnaire) => {
  const res = await axios.post(`${API_BASE}/analyze`, {
    uploadId,
    questionnaire,
  });
  return res.data; // report JSON
};

export const getReport = async (id) => {
  const res = await axios.get(`${API_BASE}/report/${id}`);
  return res.data;
};
