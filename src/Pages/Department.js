import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";
import { TextField, Select, MenuItem, Button } from "@mui/material";
import { Upload, message, Modal as AntdModal } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import { InputAdornment } from "@mui/material";
import { IoBusinessOutline } from "react-icons/io5";

const Department = () => {
  const [department, setDepartment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({}); //error show state

  const [formData, setFormData] = useState({
    department_id: "",
    department_name: "",
    department_isactive: true,
  });

  const [editMode, setEditMode] = useState(false); // Edit mode flag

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
    } catch (error) {
      console.error("Error fetching department data:", error);
      //   toast.error("Error fetching employee data.");
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchDepartment();
  }, []);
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
      return newErrors;
    };

    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setErrors(errors); // Set errors in state for display
      return; // Stop the submission
    }

    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/dept/edit/${formData.department_id}`
        : "https://aligndesk.dropyourbusiness.com/api/dept/add";

      const method = editMode ? "put" : "post";

      await axios({
        method,
        url,
        data: formData,
      });

      fetchDepartment(); // Refresh data
      closeModal();
      setErrors({}); // Clear errors after successful submission
    } catch (error) {
      console.error("Error submitting data:", error);
    }
  };

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    // { Header: "Department Id", accessor: "DepartmentId" },
    { Header: "Department Name", accessor: "DepartmentName" },
    {
      Header: "Active",
      accessor: "DepartmentIsActive",
      Cell: ({ value }) => (value ? "Active" : "Inactive"),
    },
  ];

  return (
    <div className="department-page">
      {/* <ToastContainer /> */}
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
          <FaUserTie /> Department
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
        <TableOne columns={columns} data={department.slice().reverse()} />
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
            <button type="submit">{editMode ? "Save Changes" : "Add"}</button>
            <button type="button" onClick={closeModal}>
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Department;
