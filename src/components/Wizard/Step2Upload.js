import React, { useState } from "react";
import { uploadFile } from "../../api/api";
import TablePreview from "../TablePreview";

const Step2Upload = ({ onUploaded }) => {
  const [file, setFile] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);

    setLoading(true);
    try {
      const { uploadId, preview } = await uploadFile(selectedFile);
      setPreviewData(preview); // first 20 rows
      onUploaded(uploadId); // pass uploadId to parent (wizard)
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Failed to upload file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <input type="file" accept=".csv,.json" onChange={handleFileChange} />
      {loading && <p>Uploading...</p>}
      {previewData.length > 0 && <TablePreview data={previewData} />}
    </div>
  );
};

export default Step2Upload;
