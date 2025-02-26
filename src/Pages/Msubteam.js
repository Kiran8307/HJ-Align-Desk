import { useEffect, useState } from "react";
import React from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaSearch } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";
import "./../style/pop-up.css";
import "./../style/subteam.css";
import { TextField, MenuItem } from "@mui/material";
import { InputAdornment } from "@mui/material";
import { MdGroups } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";
import { CiWarning } from "react-icons/ci";
import { Multiselect } from "multiselect-react-dropdown";
import { FaEdit, FaTrash } from "react-icons/fa";


const Msubteam = () => {
  const [subteam, setSubTeam] = useState([]);
  const [team, setTeam] = useState([]); //team
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [employee, setEmployees] = useState([]); //emp
  const [filteredSubteam, setFilteredSubteams] = useState([]); // For search functionality
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const [errors, setErrors] = useState({}); //error show state


  const [formData, setFormData] = useState({
    subteam_teammaster_id: "", //FK Team Master
    subteam_employee_ids: [], //FK Employee_Master
  });


  // State to manage delete subteam details
  const [deleteSubTeamName, setDeleteSubTeamName] = useState("");
  const [deleteSubTeamId, setDeleteSubTeamId] = useState(null);
  const [showDeleteSubTeamBox, setShowDeleteSubTeamBox] = useState(false);


  const [editMode, setEditMode] = useState(false); // Edit mode flag
  
 
  // Search filter function
  const handleSearchChange = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);


    const filtered = subteam.filter((st) => {
      return (
        st.TeamName.toLowerCase().includes(value) ||
        st.EmployeeName.toLowerCase().includes(value)
      );
    });


    setFilteredSubteams(filtered);
  };


  //Group employees under their respective teams
  const groupedTeams = filteredSubteam.reduce((acc, subteam) => {
    if (!acc[subteam.TeamName]) {
      acc[subteam.TeamName] = [];
    }
    acc[subteam.TeamName].push(subteam);
    return acc;
  }, {});


 // Fetch SubTeam data from the API
const fetchSubTeams = async () => {
  setLoading(true);
  try {
    // Fetch the teams
    const response = await axios.get(
      "https://aligndesk.dropyourbusiness.com/api/subteams"
    );
    const reversedData = response.data.subteam.reverse(); // Reverse the fetched data
    setSubTeam(reversedData);
    const subteamData = response.data.subteam.map((st) => ({
      SubTeamId: st.subteam_id,
      SubTeamMasterId: st.subteam_teammaster_id,
      SubTeamEmployeeId: st.subteam_employee_id,
    }));
    // Fetch employee data
    const employeeResponse = await axios.get(
      "https://aligndesk.dropyourbusiness.com/api/emp"
    );
    const employeeData = employeeResponse.data.employees.map((emp) => ({
      EmployeeId: emp.employee_id,
      EmployeeName: `${emp.employee_first_name} ${emp.employee_last_name}`,
      EmployeeProfile: emp.employee_profile 
        ? emp.employee_profile
        : "/images/employeeicon.png", // Default profile image if missing
    }));
    // Fetch team data
    const teamResponse = await axios.get(
      "https://aligndesk.dropyourbusiness.com/api/teams"
    );
    const teamData = teamResponse.data.team.map((t) => ({
      TeamId: t.team_id,
      TeamName: t.team_name,
    }));
    // Map subteam data with team and employee details
    const subteamDataWithDetails = subteamData.map((subteam) => {
      // Find the corresponding employee
      const employee = employeeData.find(
        (emp) => emp.EmployeeId === subteam.SubTeamEmployeeId
      );
      // Find the corresponding team
      const teamDetail = teamData.find(
        (team) => team.TeamId === subteam.SubTeamMasterId
      );
      // Return enriched subteam data
      return {
        ...subteam,
        EmployeeName: employee ? employee.EmployeeName : "Unknown Employee",
        EmployeeProfile: employee ? employee.EmployeeProfile : "/images/employeeicon.png",
        TeamName: teamDetail ? teamDetail.TeamName : "Unknown Team",
      };
    });
    console.log("Subteam Data with Employee Profile ->>", subteamDataWithDetails);
    // Update state
    setSubTeam(subteamDataWithDetails);
    setFilteredSubteams(subteamDataWithDetails); // Initialize filtered data
  } catch (error) {
    console.error("Error Fetching SubTeam", error);
  }
  setLoading(false);
};

useEffect(() => {
  fetchSubTeams();
}, []);

  //featch Team data from the API
  const fetchTeams = async () => {
    setLoading(true);
    try {
      // Fetch the teams
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/teams"
      );
      console.log(response);
      const teamData = response.data.team.map((t) => ({
        TeamId: t.team_id,
        TeamProjectID: t.team_project_id,
        TemEmpId: t.team_employee_id,
        TeamName: t.team_name,
        TeamIsActive: t.team_isactive,
      }));
      setTeam(teamData);
      console.log("Team Data->>", teamData);
    } catch (error) {
      console.error("Error fetching employee data:", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchTeams();
  }, []);

  //edit
  const handleEdit = (st) => {
    console.log("Opening Edit Modal for:", st); // Debugging log
    setFormData({
      subteam_id: st.SubTeamId,
      subteam_teammaster_id: st.SubTeamMasterId,
      subteam_employee_ids: st.SubTeamEmployeeId,
    });
    setEditMode(true);
    setIsModalOpen(true); // Ensure this updates
  };

  //delete
  // Handle delete action
  const handleDelete = async (subteamData) => {
    console.log("Opening Delete Confirmation for:", subteamData); // Debugging log
    setDeleteSubTeamName(subteamData.TeamName);
    setDeleteSubTeamId(subteamData.SubTeamId);
    setShowDeleteSubTeamBox(true);
  };
 
  // Confirm delete function
  const confirmDeleteSubTeam = async () => {
    if (!deleteSubTeamId) return;
    try {
      const response = await axios.delete(
        `https://aligndesk.dropyourbusiness.com/api/subteam/delete/${deleteSubTeamId}`
      );
      if (response.status === 200) {
        toast.success("SubTeam deleted successfully!");
        const updatedSubTeams = subteam.filter(
          (item) => item.SubTeamId !== deleteSubTeamId
        );
        setSubTeam(updatedSubTeams); // Update the subteams state after deletion
        setFilteredSubteams(updatedSubTeams); // Update the filtered subteams list
      }
      setShowDeleteSubTeamBox(false); // Close the confirmation box
    } catch (error) {
      console.error("Error deleting SubTeam:", error);
      toast.error("An error occurred while deleting the SubTeam.");
      setShowDeleteSubTeamBox(false); // Close the box on error
    }
  };

  // Cancel delete function
  const cancelDeleteSubTeam = () => {
    setShowDeleteSubTeamBox(false); // Close the confirmation box
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openModal = (subteamData = null) => {
    if (subteamData) {
      setFormData({
        subteam_id: subteamData.SubTeamId || "",
        subteam_teammaster_id: subteamData.SubTeamMasterId || "",
        subteam_employee_ids: Array.isArray(subteamData.SubTeamEmployeeId)
          ? subteamData.SubTeamEmployeeId
          : [subteamData.SubTeamEmployeeId], //Ensure it's always an array
      });
      setEditMode(true);
    } else {
      setFormData({
        subteam_id: "",
        subteam_teammaster_id: "",
        subteam_employee_ids: [], //Corrected to an empty array
      });
      setEditMode(false);
    }
    setIsModalOpen(true);
    setErrors({});
  };


  const closeModal = () => {
    setIsModalOpen(false);
  };


  //multiselectField
  const handleMultiselectChange = (selectedList) => {
    setFormData({
      ...formData,
      subteam_employee_ids: selectedList.map((item) => item.Employee_id), // Store array of employee IDs
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate form before submitting
    const validateForm = () => {
      const newErrors = {};
      if (!formData.subteam_teammaster_id) {
        newErrors.subteam_teammaster_id = "Team name is required.";
      }
      if (
        !formData.subteam_employee_ids ||
        formData.subteam_employee_ids.length === 0
      ) {
        newErrors.subteam_employee_ids = "At least one employee is required.";
      }
      return newErrors;
    };


    const errors = validateForm();


    if (Object.keys(errors).length > 0) {
      setErrors(errors); // Display validation errors
      return;
    }


    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/subteam/update/${formData.subteam_id}`
        : "https://aligndesk.dropyourbusiness.com/api/add-multiple-subteams";


      const method = editMode ? "put" : "post";


      // Send data as array
      await axios({
        method,
        url,
        data: {
          subteam_teammaster_id: formData.subteam_teammaster_id,
          subteam_employee_ids: formData.subteam_employee_ids, // Ensure it's an array
        },
      });


      toast.success(
        editMode
          ? "SubTeam updated successfully!"
          : "SubTeam added successfully!"
      );
      fetchSubTeams(); // Refresh the data
      closeModal();
      setErrors({});
    } catch (error) {
      console.error("Error submitting data:", error);
      toast.error("An error occurred while submitting data.");
    }
  };
  return (
    <div>
      <ToastContainer />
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
          <MdGroups /> SubTeam
        </h1>
        <button className="add-button" onClick={() => openModal()}>
          + Add
        </button>
      </div>


      {/* Search Bar */}
      <div className="search-bar" style={{ marginLeft: "1%", width: "20%" }}>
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
     {/* Display Trello-Style Cards */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="subteam-board">
        {Object.keys(groupedTeams).map((teamName) => (
          <div key={teamName} className="subteam-column">
            <h3 className="subteam-column-title">{teamName}</h3>
            <div className="subteam-card-container">
              {groupedTeams[teamName].map((subteam) => (
                <div key={subteam.SubTeamId} className="subteam-card">
                  {/* Moved employee image, name, and action icons inside a single row */}
                  <div className="subteam-card-header">
                    <img 
                      src={subteam.EmployeeProfile} 
                      alt={subteam.EmployeeName} 
                      className="subteam-employee-image" 
                      style={{ width: "50px", height: "50px", borderRadius: "50%" }}
                    />
                    <p className="subteam-employee">{subteam.EmployeeName}</p>
                    <div className="subteam-actions">
                      <FaEdit className="btn-edit" onClick={() => handleEdit(subteam)} />
                      <FaTrash className="btn-delete" onClick={() => handleDelete(subteam)} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
)}

      {showDeleteSubTeamBox && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header">
              <CiWarning /> Confirm Delete
            </div>
            <div className="popup-message">
              Are you sure you want to delete the subteam{" "}
              <span className="subteam-name">{deleteSubTeamName}</span> from the
              system?
            </div>
            <div className="popup-buttons">
              <button className="confirm-button" onClick={confirmDeleteSubTeam}>
                Yes, Delete
              </button>
              <button className="cancel-button" onClick={cancelDeleteSubTeam}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}


      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Team Form"
        className="add-team-modal"
        shouldCloseOnOverlayClick={false} //other click on screen, never close form modal
        style={{
          content: {
            width: "205px",
          },
        }}
      >
        <h2>{editMode ? "Edit SubTeam" : "Add SubTeam"}</h2>


        <form className="team-form" onSubmit={handleSubmit}>
          <div className="form-container">
            {/* Row 1 */}
            <div className="form-row-team">
              <div className="form-field">
                <TextField
                  select
                  label="Team"
                  name="subteam_teammaster_id"
                  value={formData.subteam_teammaster_id}
                  error={!!errors.subteam_teammaster_id}
                  helperText={errors.subteam_teammaster_id}
                  onChange={handleInputChange}
                  fullWidth
                  style={{ width: "190px" }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        style={{ color: "black" }}
                      >
                        <MdGroups />
                      </InputAdornment>
                    ),
                  }}
                >
                  <MenuItem value="">Select Team</MenuItem>
                  {team.map((teamData) => (
                    <MenuItem
                      key={teamData.TeamId}
                      value={teamData.TeamId} // Use team ID for submission
                    >
                      {teamData.TeamName}
                    </MenuItem>
                  ))}
                </TextField>
              </div>
            </div>
            {/* Row 2 */}
            <div className="form-row">
              <div className="form-field">
                {/* Select Multiple Employee */}
                <Multiselect
                  options={employee || []} // Options for the dropdown
                  selectedValues={employee.filter((item) =>
                    formData.subteam_employee_ids.includes(item.Employee_id)
                  )} // The selected values based on the `team_employee_id` array
                  displayValue="EmployeeName" // Value to display in the dropdown
                  onSelect={handleMultiselectChange} // When the user selects an item
                  onRemove={handleMultiselectChange} // When the user removes an item
                  showCheckbox={true} // Show checkboxes
                  value={formData.subteam_employee_ids}
                  error={!!errors.team_employee_id}
                  placeholder="Select Employee"
                  avoidHighlightFirstOption={true}
                  fullWidth
               />
              </div>
            </div>
            <div className="form-actions">
              <button variant="contained" color="primary" type="submit">
                {editMode ? "Save" : "Add"}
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
export default Msubteam;