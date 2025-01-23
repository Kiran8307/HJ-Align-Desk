import React, { useState,useEffect } from "react";
import axios from "axios";

function Company() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");
  
const userData = JSON.parse(localStorage.getItem("user"));
console.log("user",userData)
const userId = userData.id;

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile) {
      setUploadStatus("Please select a file to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("employee_image", selectedFile);
    try {
      const response = await axios.post(`https://aligndesk.dropyourbusiness.com/api/emp/add-image/${userId}`,formData , {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setUploadStatus(`File uploaded successfully: ${response.data.message}`);
    } catch (error) {
      setUploadStatus(`Failed to upload file: ${error.response?.data?.message || error.message}`);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Image Upload</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        <button type="submit" style={{ marginLeft: "10px" }}>Upload</button>
      </form>
      {uploadStatus && <p>{uploadStatus}</p>}
    </div>
  );
}

export default Company;
