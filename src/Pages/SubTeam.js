import { useEffect, useState } from "react";
import React from "react";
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
import { MdGroups } from "react-icons/md";
import { AiOutlineProject } from "react-icons/ai";
import { HiUserGroup } from "react-icons/hi";
import { Multiselect } from "multiselect-react-dropdown";
import {FaUser, FaAddressCard } from "react-icons/fa";

const SubTeam = () => {
  const [subteam, setSubTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({}); //error show state
  const [formData, setFormData] = useState({
    'subteam_teammaster_id' : "", //FK Team Master
    'subteam_employee_id' : "",//FK Employee_Master
     });

    const [editMode, setEditMode] = useState(false); // Edit mode flag

  //featch SubTeam data from the API
  const fetchSubTeams = async () => {
    setLoading(true);
    try {
      // Fetch the teams
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/subteams"
      );
      const subteamData = response.data.subteam.map((st) => ({
        SubTeamId: st.subteam_id,
        SubTeamMasterId: st.subteam_teammaster_id,
        SubTeamEmployeeId: st.subteam_employee_id,        
      }));
    }catch (error) {
      console.error("Error Fetching SubTeam", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchSubTeams();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openModal = (subteamData = null) => {
    if (subteamData) {
      setFormData(subteamData);
      setEditMode(true);
    } else {
      setFormData({
        subteam_id: "",
        subteam_teammaster_id: "",
        subteam_employee_id: "",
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validateForm = () => {
      const newErrors = {};
      if (!formData.subteam_teammaster_id) {
        newErrors.subteam_teammaster_id = "Team name is required.";
      }

      if (!formData.subteam_employee_id) {
        newErrors.subteam_employee_id = "Employee name is required.";
      }
      return newErrors;
    };

    const errors = validateForm();

    // if (Object.keys(errors).length > 0) {
    //   setErrors(errors); // Set errors in state for display
    //   return; // Stop the submission
    // }

    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/subteam/edit/${formData.subteam_id}`
        : "https://aligndesk.dropyourbusiness.com/api/subteam/add";

      const method = editMode ? "put" : "post";

      await axios({
        method,
        url,
        data: formData,
      });

      fetchSubTeams(); // Refresh data
      closeModal();
      setErrors({}); // Clear errors after successful submission
    } catch (error) {
      console.error("Error submitting data:", error);
    }
  };

    //Table columns
    const columns = [
      { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
      { Header: "Team Name",
        accessor: "SubTeamMasterId",
        Cell: ({ value }) => (value ? value.toLocaleString() : "N/A"), },
      {
        Header: "Employee Name",
        accessor: "SubTeamEmployeeId",
        Cell: ({ value }) => (value ? value.toLocaleString() : "N/A"),
      },
    ]

  return (
    <div>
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
        <FaUserTie /> SubTeam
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
      <TableOne columns={columns} data={subteam.slice().reverse()} />
    )}
<Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Team Form"
        className="add-team-modal"
        shouldCloseOnOverlayClick={false} //other click on screen, never close form modal
        style={{
          content: {
            width: "400px",
          },
        }}
      >
         <h2>{editMode ? "Edit Team" : "Add Team"}</h2>

<form className="team-form" onSubmit={handleSubmit}>
<div className="form-container">
            {/* Row 1 */}
            <div className="form-row-team">
            <div className="form-field">
              <TextField
                label="Team Name"
                name="subteam_teammaster_id"
                value={formData.subteam_teammaster_id}
                error={!!errors.subteam_teammaster_id}
                helperText={errors.subteam_teammaster_id}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <MdGroups />
                    </InputAdornment>
                  ),
                }}
              />

 </div>
 </div>
   {/* Row 2 */}
   <div className="form-row">
   <div className="form-field">
             
   {/* <TextField
                  select
                  label="Employee"
                  name="subteam_employee_id"
                  value={formData.subteam_employee_id}
                  error={!!errors.subteam_employee_id}
                  helperText={errors.subteam_employee_id}
                  onChange={handleInputChange}
                  fullWidth
                  style={{ width: "190px" }}
                >
                  <MenuItem value="">Select Company</MenuItem>
                  {company.map((companyData) => (
                    <MenuItem
                      key={companyData.CompanyId}
                      value={companyData.CompanyId}
                    >
                      {companyData.CompanyName}
                    </MenuItem>
                  ))}
  </TextField> */}
  </div></div>
  <div className="form-actions">
              <button variant="contained" color="primary" type="submit">
                {editMode ? "Save Changes" : "Add"}
              </button>
              <button
                variant="outlined"
                onClick={closeModal}
                className="close-button"
              >
                Cancel
              </button>
            </div>
          </div>
  </form>
   </Modal>
   </div>
    

  );
  };

export default SubTeam;