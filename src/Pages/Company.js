import { useEffect, useState } from "react"; // React Hooks
import React from "react";
import axios from "axios"; //Axios for API calls
import TableOne from "../Table/TableOne"; // Import your table component
import Modal from "react-modal"; // Modal for adding/editing companies
import "./../style/modal.css";
import "./../style/common.css";
import "./../Table/table.css";
import "./../style/pop-up.css";
// import "font-awesome/css/font-awesome.min.css";
import { CiWarning } from "react-icons/ci";
import { ToastContainer, toast } from "react-toastify"; // Notifications
// UI Components from Material UI & Ant Design
import { TextField, MenuItem, InputAdornment, styled } from "@mui/material";
import { Upload, Modal as AntdModal } from "antd";
import { InboxOutlined } from "@ant-design/icons";
// Icons for UI elements
import { AiOutlineProject } from "react-icons/ai";
import { GiWorld } from "react-icons/gi";
import { MdEmail, MdBadge, MdPreview, MdDelete } from "react-icons/md";
import {
  FaBuilding,
  FaSearch,
  FaAddressCard,
  FaFileUpload,
} from "react-icons/fa";
import { TbMapPinCode } from "react-icons/tb";
import { FaMobileRetro, FaTreeCity, FaCity } from "react-icons/fa6";
import { BiSolidShow } from "react-icons/bi";
import { Exception } from "sass";

const Company = () => {
  // Store company, country, state, and city data
  const [company, setCompany] = useState([]);
  const [country, setCountry] = useState([]);
  const [state, setState] = useState([]);
  const [city, setCity] = useState([]);

  const [loading, setLoading] = useState(true); // Loading state for API calls

  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state (for adding/editing a company)

  // State for filtered companies (search functionality)
  const [filteredCompany, setFilteredCompanys] = useState([]); // For search functionality store

  //This is for File uploading
  const [fileList, setFileList] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");

  const [errors, setErrors] = useState({}); // Error handling state(Validation Errors)

  // Define state variables for deletion
  const [deleteCompanyName, setDeleteCompanyName] = useState("");
  const [deleteCompanyId, setDeleteCompanyId] = useState(null);
  const [showDeleteCompanyBox, setShowDeleteCompanyBox] = useState(false);

  const [companyProfile, setCompanyProfile] = useState(
    "../images/imageicon.png"
  ); // State to store profile image

  // Define state variables for logo uploading
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState(null);
  const [selectedCompanyName, setSelectedCompanyName] = useState("");

  // Form data for creating/updating a company
  const [formData, setFormData] = useState({
    company_country: "", //FK Country Master
    company_state: "", //FK State Master
    company_city: "", //FK City Master
    company_name: "",
    company_email: "",
    company_contact: "",
    company_address: "",
    company_pincode: "",
    company_type: "",
    company_logo: "",
    company_attachfile: "",
  });

  const [editMode, setEditMode] = useState(false); // Edit mode flag

  // Handle file selection
  const handleFileChange = (info) => {
    let files = info.fileList.map((file) => file.originFileObj || file);
    setFileList(files);
  };

  //Handle remove file
  const handleRemoveFile = (fileToRemove) => {
    setFileList((prevFiles) =>
      prevFiles.filter((file) => file !== fileToRemove)
    );
    if (previewImage === URL.createObjectURL(fileToRemove.originFileObj)) {
      setPreviewImage(""); // Clear preview if removed
    }
  };

  // Handle file preview
  const handlePreview = async (file) => {
    let previewUrl =
      file.url ||
      (file.originFileObj ? URL.createObjectURL(file.originFileObj) : null);

    if (previewUrl) {
      setPreviewImage(previewUrl);
      setPreviewVisible(true);
      setPreviewTitle(file.name || "File Preview");
    } else {
      console.error("Invalid file for preview:", file);
    }
  };

  //edit
  const handleEdit = (c) => {
    setFormData({
      company_id: c.CompanyId,
      company_country: c.Country || "",
      company_state: c.State || "",
      company_city: c.City || "",
      company_name: c.CompanyName || "",
      company_email: c.CompanyEmail || "",
      company_contact: c.CompanyContact || "",
      company_address: c.CompanyAddress || "",
      company_pincode: c.CompanyPincode || "",
      company_type: c.CompanyType || "",
      company_logo: c.CompanyLogo || "",
      company_attachfile: c.CompanyAttach || "",
    });
    setEditMode(true); // Enable edit mode
    setIsModalOpen(true); // Open modal with pre-filled data
  };

  //delete
  // Handle delete action for company, set company name and ID
  const handleDelete = async (c) => {
    const company_id = c.CompanyId;
    const company_name = c.CompanyName; // Get the company name for display

    if (!company_id) {
      toast.error("Invalid company ID. Please try again.");
      return;
    }

    // Set company name and ID to state before showing the pop-up
    setDeleteCompanyName(company_name); // Dynamically set the company name
    setDeleteCompanyId(company_id); // Dynamically set the company ID
    setShowDeleteCompanyBox(true); // Show the confirmation popup
  };

  // Confirm delete action for company
  const confirmDeleteCompany = async () => {
    if (!deleteCompanyId) return;

    try {
      const response = await axios.delete(
        `https://aligndesk.dropyourbusiness.com/api/company/delete/${deleteCompanyId}`
      );
      console.log("response", response);
      if (response.status === 200) {
        toast.success("Company deleted successfully!");
        console.log("success delete");
        const updatedCompanys = company.filter(
          (item) => item.CompanyId !== deleteCompanyId
        );
        setCompany(updatedCompanys); // Update the company state after deletion
        setFilteredCompanys(updatedCompanys); // Ensure filtered list is also updated
      }
      setShowDeleteCompanyBox(false); // Close the confirmation box after deletion
    } catch (error) {
      console.error("Error deleting Company:", error);
      toast.error("An error occurred while deleting the Company.");
      setShowDeleteCompanyBox(false); // Close the box on error
    }
  };

  // Cancel delete action for company
  const cancelDeleteCompany = () => {
    setShowDeleteCompanyBox(false); // Close the confirmation box without deleting
  };

  //logo confirmation
  const handleImageSelection = (CompanyId, CompanyName, img) => {
    if (!img) {
      toast.error("Please select an image.");
      return;
    }
    console.log("Image selected for upload:", img); // Debugging
    setSelectedImage(img);
    setSelectedCompanyId(CompanyId);
    setSelectedCompanyName(CompanyName);
    setIsUploadModalOpen(true); // Open confirmation modal
  };

  const confirmImageUpload = async () => {
    if (!selectedImage || !selectedCompanyId) return;

    const formData = new FormData();
    formData.append("company_logo", selectedImage);

    setIsUploadModalOpen(false);
    setLoading(true);

    try {
      const response = await axios.post(
        `https://aligndesk.dropyourbusiness.com/api/companylogo/add-image/${selectedCompanyId}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Image uploaded successfully!");
        fetchCompanys(); // Refresh company after upload
      } else {
        toast.error("Failed to upload image.");
      }
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("An error occurred while uploading the image.");
    }
    setIsUploadModalOpen(false); // Close the confirmation modal
    setSelectedImage(null);
    setSelectedCompanyId(null);
    setSelectedCompanyName("");
  };

  const cancelImageUpload = () => {
    setIsUploadModalOpen(false);
    setSelectedImage(null);
    setSelectedCompanyId(null);
    setSelectedCompanyName("");
  };

  // Fetch Country data from the API
  const fetchCountry = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/countries"
      );
      const countryData = response.data.data.map((country) => ({
        CountryId: country.id,
        CountryName: country.name,
      }));
      console.log("Fetched Countries:", countryData);
      setCountry(countryData);
    } catch (error) {
      console.error("Error fetching country data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCountry();
  }, []);

  // Fetch State data based on selected Country
  const fetchState = async (countryId) => {
    if (!countryId) return; // Prevent API call if country is not selected
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/states/${countryId}`
      );
      const stateData = response.data.data.map((state) => ({
        StateId: state.id,
        StateName: state.name,
      }));
      console.log("stateName-->", stateData.StateName);
      setState(stateData);
    } catch (error) {
      console.error("Error fetching state data:", error);
    }
    setLoading(false);
  };

  // Fetch City data based on selected State
  const fetchCity = async (stateId) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/cities/${stateId}`
      );
      const cityData = response.data.data.map((city) => ({
        CityId: city.id,
        CityName: city.name,
      }));
      setCity(cityData);
    } catch (error) {
      console.error("Error fetching city data:", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    if (formData.company_country) {
      fetchState(formData.company_country); // Fetch states when a country is selected
    }
  }, [formData.company_country]);
  useEffect(() => {
    if (formData.company_state) {
      fetchCity(formData.company_state); // Fetch cities when a state is selected
    }
  }, [formData.company_state]);

  //featch Company data from the API
  const fetchCompanys = async () => {
    setLoading(true);
    try {
      // Fetch the company
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/company"
      );
      const companyData = response.data.company.map((c) => ({
        CompanyId: c.company_id,
        Country: c.country.id,
        State: c.state.id,
        City: c.city.id,
        CompanyName: c.company_name,
        CompanyEmail: c.company_email,
        CompanyContact: c.company_contact,
        CompanyAddress: c.company_address,
        CompanyPincode: c.company_pincode,
        CompanyType: c.company_type,
        CompanyLogo: c.company_logo || "../images/imageicon.png", // Default image callback,
        CompanyAttach: c.company_attachfile,
      }));
      if (companyData.length > 0) {
        setCompanyProfile(companyData[0].Profile); // Set first admin's profile as default
      }
      console.log("Company Data main->>", companyData.state);
      // Update tasks state with the enriched data
      setCompany(companyData);
      setFilteredCompanys(companyData); //Initialize search data
    } catch (error) {
      console.error("Error Fetching CompanyData", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchCompanys(); // Fetch data only when the component first appears
    console.log("Component Mounted!");
  }, []); // Runs only once, when the component first appears

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openModal = (companyData = null) => {
    if (companyData) {
      setFormData(companyData);
      // setEditMode(true);
    } else {
      setFormData({
        company_id: "",
        company_country: "",
        company_state: "",
        company_city: "",
        company_name: "",
        company_email: "",
        company_contact: "",
        company_address: "",
        company_pincode: "",
        company_type: "",
        company_logo: "",
        company_attachfile: "",
      });
      setEditMode(false);
    }
    setIsModalOpen(true);
    // Reset validation errors
    setErrors({});
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Handle Form Submission both adding and updating a company.
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("submit--->");

    //Validate the form
    const validateForm = () => {
      const newErrors = {};

      // if (!formData.company_name) {
      //   newErrors.company_name = "Company name is required.";
      // } else if (!editMode) {
      //   // Only check for duplicates in add mode
      //   const duplicateCompany = company.find(
      //     (c) =>
      //       c.CompanyName.toLowerCase() === formData.company_name.toLowerCase()
      //   );

      //   if (duplicateCompany) {
      //     newErrors.company_name = "Company name already exists!";
      //   }
      // }

      // if (!formData.company_email) {
      //   newErrors.company_email = "Email is required.";
      // } else if (!/\S+@\S+\.\S+/.test(formData.company_email)) {
      //   newErrors.company_email = "Please enter a valid email address.";
      // } else if (!editMode) {
      //   // Only check for duplicates in add mode
      //   const duplicateEmail = company.find(
      //     (c) =>
      //       c.CompanyEmail.toLowerCase() ===
      //       formData.company_email.toLowerCase()
      //   );

      //   if (duplicateEmail) {
      //     newErrors.company_email = "Email already exists!";
      //   }
      // }

      if (!formData.company_name) {
        newErrors.company_name = "Company name is required.";
      } else if (!editMode) {
        // Only check for duplicates in add mode
        const duplicateCompany = company.find(
          (c) =>
            c.CompanyName.toLowerCase() === formData.company_name.toLowerCase()
        );

        if (duplicateCompany) {
          newErrors.company_name = "Company name already exists!";
        }
      } else {
        // Skip duplicate check if editing the same company
        const duplicateCompany = company.find(
          (c) =>
            c.CompanyName.toLowerCase() ===
              formData.company_name.toLowerCase() &&
            c.CompanyId !== formData.company_id // Allow same company to keep its name
        );

        if (duplicateCompany) {
          newErrors.company_name = "Company name already exists!";
        }
      }

      if (!formData.company_email) {
        newErrors.company_email = "Email is required.";
      } else if (!/\S+@\S+\.\S+/.test(formData.company_email)) {
        newErrors.company_email = "Please enter a valid email address.";
      } else if (!editMode) {
        // Only check for duplicates in add mode
        const duplicateEmail = company.find(
          (c) =>
            c.CompanyEmail.toLowerCase() ===
            formData.company_email.toLowerCase()
        );

        if (duplicateEmail) {
          newErrors.company_email = "Email already exists!";
        }
      } else {
        // Skip duplicate check if editing the same company
        const duplicateEmail = company.find(
          (c) =>
            c.CompanyEmail.toLowerCase() ===
              formData.company_email.toLowerCase() &&
            c.CompanyId !== formData.company_id // Allow the same company to keep its email
        );

        if (duplicateEmail) {
          newErrors.company_email = "Email already exists!";
        }
      }

      if (!formData.company_contact) {
        newErrors.company_contact = "Contact number is required.";
      } else if (!/^\d{10}$/.test(formData.company_contact)) {
        newErrors.company_contact = "Contact number must be 10 digits.";
      }
      if (!/^\d{6}$/.test(formData.company_pincode)) {
        newErrors.company_pincode = "Pincode must be 6 digits.";
      }
      return newErrors;
    };

    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setErrors(errors); // Set errors in state for display
      return; // Stop the submission
    }

    if (editMode) {
      // Find the existing company by ID
      const existingCompany = company.find(
        (c) => c.CompanyId === formData.company_id
      );
      console.log("existingCompany-->", existingCompany);
      if (existingCompany) {
        // Prevent updating company_name and company_email
        formData.company_name = existingCompany.CompanyName;
        formData.company_email = existingCompany.CompanyEmail;
      }
    } else {
      // Check for duplicate company name and email when adding a new company
      const duplicateCompany = company.find(
        (c) =>
          c.CompanyName.toLowerCase() === formData.company_name.toLowerCase() &&
          c.CompanyEmail.toLowerCase() === formData.company_email.toLowerCase()
      );
      if (duplicateCompany) {
        toast.error("Company with this name and email already exists!");
        return; // Stop form submission
      }
    }

    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/company/update/${formData.company_id}`
        : "https://aligndesk.dropyourbusiness.com/api/company/add";

      const method = editMode ? "put" : "post";

      await axios({
        method,
        url,
        data: formData, // <--- This is the payload being sent to the API
      });
      toast.success(
        editMode
          ? "Company updated successfully!"
          : "Company added successfully!"
      );
      fetchCompanys(); // Refresh data
      closeModal();
      setErrors({}); // Clear errors after successful submission
    } catch (error) {
      console.error("Error submitting data:", error);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error("An unexpected error occurred. Please try again.");
      }
    }
  };

  //for upload file attachment
  const handleFileUpload = async (CompanyId, file) => {
    console.log("file uplpoad", file);
    if (!file) {
      toast.error("Please select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("company_attachfile", file);
    setLoading(true);

    try {
      const response = await axios.post(
        `https://aligndesk.dropyourbusiness.com/api/company/add-document/${CompanyId}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("File uploaded successfully!");
        fetchCompanys(); // Refresh tasks after upload
      } else {
        toast.error("Failed to upload file.");
      }
    } catch (error) {
      console.error("File upload error:", error);
      toast.error(
        "An error occurred: The company attach file must be a file of type: pdf, doc, docx, xlsx, csv, txt"
      );
    }
  };

  const handleFileDelete = async (c) => {
    const company_id = c.CompanyId;
    if (!company_id) {
      toast.error("Invalid company ID. Please try again.");
      return;
    }
    const confirmed = window.confirm(
      "Are you sure you want to Delete this Company File?"
    );
    if (!confirmed) return;
    try {
      const response = await axios.delete(
        `https://aligndesk.dropyourbusiness.com/api/company/delete-document/${company_id}`
      );
      console.log("response", response);
      if (response.status === 200 || response.status === 201) {
        // Remove the deleted comoanys from the state
        toast.success("Company File Deleted Successfully!");
        console.log("success delete");
        fetchCompanys();
      }
    } catch (error) {
      console.error("Error deleting Company:", error);
      toast.error("An error occurred while deleting the Company File.");
    }
  };
  //for upload image attachment in  company
  const handleImageUpload = async (CompanyId, img) => {
    console.log("image upload", img);
    if (!img) {
      toast.error("Please select a image.");
      return;
    }

    const formData = new FormData();
    formData.append("company_logo", img);

    try {
      const response = await axios.post(
        `https://aligndesk.dropyourbusiness.com/api/companylogo/add-image/${CompanyId}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Image uploaded successfully!");
        fetchCompanys(); // Refresh company after upload
      } else {
        toast.error("Failed to upload image.");
      }
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("An error occurred while uploading the image.");
    }
  };

  //Table columns
  const columns = [
    { Header: "Sr.No", accessor: (row, index) => index + 1, id: "index" },
    {
      Header: "Profile",
      accessor: "CompanyLogo",
      Cell: ({ row }) => (
        <div>
          <label
            htmlFor={`img-upload-${row.original.CompanyId}`}
            style={{ cursor: "pointer" }}
          >
            <img
              src={row.original.CompanyLogo}
              alt="Profile"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          </label>
          <input
            type="file"
            id={`img-upload-${row.original.CompanyId}`}
            style={{ display: "none" }}
            onChange={(e) =>
              handleImageSelection(
                row.original.CompanyId,
                row.original.CompanyName,
                e.target.files[0]
              )
            }
          />
        </div>
      ),
    },
    {
      Header: "Company",
      accessor: "CompanyName",
      className: "table-cell capitalize-text",
    },
    {
      Header: "Type",
      accessor: "CompanyType",
      className: "table-cell capitalize-text",
    },
    {
      Header: "Email",
      accessor: "CompanyEmail",
      className: "table-cell email-cell",
      Cell: ({ row }) => (
        <span className="email-cell">
          {row.original.CompanyEmail.toLowerCase()}
        </span>
      ),
    },
    { Header: "Contact", accessor: "CompanyContact", className: "table-cell" },
    {
      Header: "Address",
      accessor: "CompanyAddress",
      className: "table-cell capitalize-text",
      Cell: ({ row }) =>
        `${row.original.CompanyAddress}, ${row.original.CompanyPincode}`,
    },
    {
      Header: "City",
      accessor: "City",
      // Cell: ({ row }) => {
      //   const cityName =
      //     city.find((c) => c.CityId === row.original.City)
      //       ?.CityName || "N/A";
      //   return <span>{cityName}</span>;
      // },
      className: "table-cell capitalize-text",
    },
    {
      Header: "State",
      accessor: "State",
      // Cell: ({ row }) => {
      //   const stateName =
      //     state.find((c) => c.StateId === row.original.State)
      //       ?.StateName || "N/A";
      //   return <span>{stateName}</span>;
      // },
      className: "table-cell capitalize-text",
    },
    {
      Header: "Country",
      accessor: "Country",
      className: "table-cell capitalize-text",
      // Cell: ({ row }) => {
      //   const countryName =
      //     country.find((c) => c.CountryId === row.original.Country)
      //       ?.CountryName || "N/A";
      //   return <span>{countryName}</span>;
      // },
    },      
    // Single File Upload & Preview
    {
      Header: "File",
      accessor: "CompanyAttach",
      Cell: ({ row }) => {
        const [isHovered, setIsHovered] = useState(false);
        const hasFile = !!row.original.CompanyAttach; // Check if file exists

        return (
          <div
            className="file-cell"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* If no file, show upload option */}
            {!hasFile ? (
              <>
                <label
                  htmlFor={`file-upload-${row.original.CompanyId}`}
                  className="file-upload-label"
                >
                  <FaFileUpload className="file-icon" />
                </label>
                <input
                  type="file"
                  id={`file-upload-${row.original.CompanyId}`}
                  style={{ display: "none" }}
                  onChange={(e) =>
                    handleFileUpload(row.original.CompanyId, e.target.files[0])
                  }
                />
              </>
            ) : (
              <>
                {/* Show Preview Icon */}
                <MdPreview className="file-icon" />

                {/* Show options on hover */}
                {isHovered && (
                  <div className="file-hover-options">
                    <a
                      href={row.original.CompanyAttach}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="file-option"
                    >
                      <MdPreview className="file-icon" />
                      Preview
                    </a>

                    <button
                      onClick={() => handleFileDelete(row.original)}
                      className="file-delete-button"
                    >
                      <MdDelete className="file-icon" />
                      Delete
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div>
      <ToastContainer />
      {loading}
      <div
        className="page-head"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "10px",
          marginLeft: "1%",
          marginRight: "2%",
        }}
      >
        <h1>
          <FaBuilding /> Company
        </h1>
        <button className="add-button" onClick={() => openModal()}>
          + Add
        </button>
      </div>

      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne
          columns={columns}
          data={filteredCompany.slice().reverse()}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      )}

      {showDeleteCompanyBox && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header">
              <CiWarning />
              Confirm Delete
            </div>

            <div className="popup-message">
              Are you sure you want to remove the company{" "}
              <span className="company-name">
                <strong>{deleteCompanyName}</strong>
              </span>{" "}
              from the system?
            </div>
            <div className="popup-buttons">
              <button
                className="confirm-button"
                onClick={confirmDeleteCompany} // Trigger confirmDeleteCompany
              >
                Yes, Delete
              </button>
              <button
                className="cancel-button"
                onClick={cancelDeleteCompany} // Trigger cancelDeleteCompany
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* // Upload Confirmation Modal for Company */}
      <Modal
        isOpen={isUploadModalOpen}
        onRequestClose={cancelImageUpload}
        contentLabel="Confirm Upload"
        className="upload-confirmation-modal"
      >
        <h2>
          <CiWarning />
          Confirm Upload
        </h2>
        <p>
          Are you sure you want to upload this logo for{" "}
          <strong>{selectedCompanyName}</strong> Comapny?
        </p>
        <div className="form-actions">
          <button onClick={confirmImageUpload} className="confirm-button">
            Yes, Upload
          </button>
          <button onClick={cancelImageUpload} className="cancel-button">
            Cancel
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Company Form"
        className="add-comapny-modal"
        style={{
          content: {
            width: "625px",
          },
        }}
        shouldCloseOnOverlayClick={false} //other click on screen, never close form modal
      >
        <h2>{editMode ? "Edit Company" : "Add Company"}</h2>

        <form className="company-form" onSubmit={handleSubmit}>
          {/* Row 1 */}
          <div className="form-main">
            <div className="form-row">
              <TextField
                label="Comapny Name"
                name="company_name"
                value={formData.company_name}
                error={!!errors.company_name}
                helperText={errors.company_name}
                onChange={handleInputChange}
                // disabled={editMode} //Disable when editing
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <AiOutlineProject />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                label="E-mail"
                name="company_email"
                value={formData.company_email}
                error={!!errors.company_email}
                helperText={errors.company_email}
                onChange={handleInputChange}
                // disabled={editMode} // Disable when editing
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <MdEmail />
                    </InputAdornment>
                  ),
                }}
              />
            </div>
            {/* Row-2 */}
            <div className="form-row">
              <div className="form-field">
                <TextField
                  select
                  label="company_type"
                  name="company_type"
                  value={formData.company_type}
                  error={!!errors.company_type}
                  helperText={errors.company_type}
                  onChange={handleInputChange}
                  fullWidth
                  style={{ width: "295px" }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        style={{ color: "black" }}
                      >
                        <MdBadge />
                      </InputAdornment>
                    ),
                  }}
                >
                  <MenuItem value="">Select Type</MenuItem>
                  <MenuItem value="Private Limited Company (Pvt. Ltd.)">
                    Private Limited Company (Pvt. Ltd.)
                  </MenuItem>
                  <MenuItem value="Public Limited Company">
                    Public Limited Company
                  </MenuItem>
                  <MenuItem value="Limited Liability Partnership (LLP)">
                    Limited Liability Partnership (LLP)
                  </MenuItem>
                  <MenuItem value="One-Person Company (OPC)">
                    One-Person Company (OPC)
                  </MenuItem>
                  <MenuItem value="Sole Proprietorship or Partnership">
                    Sole Proprietorship or Partnership
                  </MenuItem>
                </TextField>
              </div>
              <TextField
                label="Contact"
                name="company_contact"
                value={formData.company_contact}
                error={!!errors.company_contact}
                helperText={errors.company_contact}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaMobileRetro />
                    </InputAdornment>
                  ),
                }}
              />
            </div>
            {/* Row-3 */}
            <div className="form-row">
              <TextField
                select
                label="Country"
                name="company_country"
                value={formData.company_country}
                error={!!errors.company_country}
                helperText={errors.company_country}
                onChange={handleInputChange}
                fullWidth
                style={{ width: "190px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <GiWorld />
                    </InputAdornment>
                  ),
                }}
              >
                {/* <MenuItem value="">Select Company</MenuItem> */}
                {country.map((countryData) => (
                  <MenuItem
                    key={countryData.CountryId}
                    value={countryData.CountryId}
                  >
                    {countryData.CountryName}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="State"
                name="company_state"
                value={formData.company_state}
                error={!!errors.company_state}
                helperText={errors.company_state}
                onChange={handleInputChange}
                fullWidth
                style={{ width: "190px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaCity />
                    </InputAdornment>
                  ),
                }}
              >
                {/* <MenuItem value="">Select State</MenuItem> */}
                {state.map((stateData) => (
                  <MenuItem key={stateData.StateId} value={stateData.StateId}>
                    {stateData.StateName}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="City"
                name="company_city"
                value={formData.company_city}
                error={!!errors.company_city}
                helperText={errors.company_city}
                onChange={handleInputChange}
                fullWidth
                style={{ width: "190px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaTreeCity />
                    </InputAdornment>
                  ),
                }}
                FaTreeCity
              >
                {/* <MenuItem value="">Select State</MenuItem> */}
                {city.map((cityData) => (
                  <MenuItem key={cityData.CityId} value={cityData.CityId}>
                    {cityData.CityName}
                  </MenuItem>
                ))}
              </TextField>
            </div>
            {/* Row-4 */}
            <div className="form-row"></div>
            <TextField
              label="Residential Address"
              name="company_address"
              id="outlined-textarea"
              value={formData.company_address}
              error={!!errors.company_address}
              helperText={errors.company_address}
              onChange={handleInputChange}
              fullWidth
              style={{ width: "400px", marginLeft: "10px" }}
              multiline
              rows={1} // You can adjust the number of rows as needed
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" style={{ color: "black" }}>
                    <FaAddressCard />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              label="Pincode"
              name="company_pincode"
              className="pincode"
              value={formData.company_pincode}
              error={!!errors.company_pincode}
              helperText={errors.company_pincode}
              onChange={handleInputChange}
              style={{ width: "190px", marginLeft: "20px" }}
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" style={{ color: "black" }}>
                    <TbMapPinCode />
                  </InputAdornment>
                ),
              }}
            />
          </div>
          {/* Actions */}
          <div className="form-actions">
            <button variant="contained" color="primary" type="submit">
              {editMode ? "Edit" : "+ Add"}
            </button>
            <button
              variant="outlined"
              onClick={closeModal}
              className="close-button"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Company;
