import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaSearch, FaUserTie } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";
import { TextField } from "@mui/material";
import { InputAdornment } from "@mui/material";
import { IoBusinessOutline } from "react-icons/io5";
import { ToastContainer, toast } from "react-toastify";


const Department = () => {
  const [department, setDepartment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredDepartments, setFilteredDepartments] = useState([]); // For search functionality
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const [errors, setErrors] = useState({}); //error show state
  const [formData, setFormData] = useState({
    department_id: "",
    department_name: "",
    department_isactive: true,
  });
  const [editMode, setEditMode] = useState(false); // Edit mode flag
  // Search filter function
  const handleSearchChange = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    const filtered = department.filter((dept) =>
      dept.DepartmentName.toLowerCase().includes(value)
    );
    setFilteredDepartments(filtered);
  };
  //code for delete department
  const handleDelete = async (dept) => {
    const department_id = dept.DepartmentId;
    if (!department_id) {
      toast.error("Invalid department ID. Please try again.");
      return;
    }
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?"
    );
    if (!confirmed) return;
    try {
      const response = await axios.delete(
        `https://aligndesk.dropyourbusiness.com/api/dept/delete/${department_id}`
      );
      console.log("response", response);
      if (response.status === 200) {
        // Remove the deleted department from the state
        toast.success("Department deleted successfully!");
        console.log("success delete");
        const updatedDepartments = department.filter(
          (item) => item.DepartmentId !== department_id
        );
        setDepartment(updatedDepartments); //update the department state after delete the department
        setFilteredDepartments(updatedDepartments); //Ensure filtered list is also updated // Page Referace when delete data
      }
    } catch (error) {
      console.error("Error deleting department:", error);
      toast.error("An error occurred while deleting the department.");
    }
  };
  // Fetch Department data from the API
  const fetchDepartment = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/dept"
      );
      const deptData = response.data.department.map((dept) => ({
        DepartmentId: dept.department_id,
        DepartmentName: dept.department_name,
        DepartmentIsActive: dept.department_isactive,
      }));
      console.log("department-->", deptData);
      setDepartment(deptData);
      setFilteredDepartments(deptData); // Initialize filtered data
    } catch (error) {
      console.error("Error fetching department data:", error);
      //   toast.error("Error fetching employee data.");
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchDepartment();
  }, []);
  //edit
  const handleEdit = (dept) => {
    setFormData({
      department_id: dept.DepartmentId,
      department_name: dept.DepartmentName,
      department_isactive: dept.DepartmentIsActive,
    });
    setEditMode(true); // Enable edit mode
    setIsModalOpen(true); // Open modal with pre-filled data
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const openModal = (deptData = null) => {
    if (deptData) {
      setFormData(deptData);
      setEditMode(true);
    } else {
      setFormData({
        department_id: "",
        department_name: "",
        department_isactive: true,
      });
      setEditMode(false);
    }
    // Reset validation errors
    setErrors({});
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate the form
    const validateForm = () => {
      const newErrors = {};
      if (!formData.department_name) {
        newErrors.department_name = "Department name is required.";
      }
      // Check for duplicate department name
    const isDuplicate = department.some(dept => dept.DepartmentName.toLowerCase() === formData.department_name.toLowerCase());
    if (isDuplicate && !editMode) { // Only check for duplicates when not in edit mode
      newErrors.department_name = "Department name already exists.";
    }
      return newErrors;
    };
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setErrors(errors); // Set errors in state for display
      return; // Stop the submission
    }
    // 🔍 Check if department with the same name already exists
    const duplicateDepartment = department.find(
      (d) =>
        d.DepartmentName.toLowerCase() ===
        formData.department_name.toLowerCase()
    );

    if (duplicateDepartment) {
      toast.error("Department with this name already exists!");
      return; // Stop form submission
    }

    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/dept/update/${formData.department_id}`
        : "https://aligndesk.dropyourbusiness.com/api/dept/add";
      console.log("Submitting to URL:", url);
      const method = editMode ? "put" : "post";
      await axios({
        method,
        url,
        data: formData, // <--- This is the payload being sent to the API
      });
      toast.success(
        editMode
          ? "Department updated successfully!"
          : "Department added successfully!"
      );
      fetchDepartment(); // Refresh data
      closeModal();
      setErrors({}); // Clear errors after successful submission
    } catch (error) {
      console.error("Error submitting data:", error);
      toast.error("Company with this name and email already exists!");
    }
  };
  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    // { Header: "Department Id", accessor: "DepartmentId" },
    { Header: "Department", accessor: "DepartmentName" },
    {
      Header: "Active",
      accessor: "DepartmentIsActive",
      Cell: ({ value }) => (value ? "Active" : "Inactive"),
    },
  ];
  return (
    <div className="department-page">
      <ToastContainer />
      <div
        className="page-head"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "10px",
          marginLeft: "15%",
          marginRight: "2%",
        }}
      >
        <h1>
          <IoBusinessOutline /> Department
        </h1>
        <button className="add-button" onClick={() => openModal()}>
          + Add
        </button>
      </div>
      {/* Search Bar */}
      <div className="search-bar" style={{ marginLeft: "15%", width: "20%" }}>
        <TextField
          label="Search"
          variant="outlined"
          value={searchTerm}
          onChange={handleSearchChange}
          // fullWidth
          style={{ height: "8vh" }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start" style={{ color: "black" }}>
                <FaSearch />
              </InputAdornment>
            ),
          }}
        />
      </div>
      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={filteredDepartments.slice().reverse()} handleEdit={handleEdit} handleDelete={handleDelete} />
      )}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        shouldCloseOnOverlayClick={false} //other click on screen, never close form modal
        contentLabel="Department Form"
        className="add-department-modal"
        style={{
          content: {
            width: "400px",
          },
        }}
      >
        <h2>{editMode ? "Edit Department" : "Add  Department"}</h2>

        <form className="department-form" onSubmit={handleSubmit}>

          <div className="form-container">
            {/* Row 1 */}
            <div className="form-row">
              <div className="form-field">
                <TextField
                  label="Department Name"
                  name="department_name"
                  value={formData.department_name}
                  error={!!errors.department_name}
                  helperText={errors.department_name}
                  onChange={handleInputChange}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        style={{ color: "black" }}
                      >
                        <IoBusinessOutline />
                      </InputAdornment>
                    ),
                  }}
                />
              </div>
            </div>
          </div>
          <div className="all-button-form">
            <button type="submit">{editMode ? "Save" : "Add"}</button>
            <button type="button" onClick={closeModal} className="close-button">
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Department;
