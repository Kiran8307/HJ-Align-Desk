import { useEffect, useState } from "react";
import React from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaSearch } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";
import { TextField, MenuItem } from "@mui/material";
import { InputAdornment } from "@mui/material";
import { MdGroups } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";


const SubTeam = () => {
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
    subteam_employee_id: "", //FK Employee_Master
  });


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


      // Fetch employee data
      const employeeResponse = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/emp"
      );
      const employeeData = employeeResponse.data.employees;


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
          (emp) => emp.employee_id === subteam.SubTeamEmployeeId
        );


        // Find the corresponding team
        const teamDetail = teamData.find(
          (team) => team.TeamId === subteam.SubTeamMasterId
        );


        // Return enriched subteam data
        return {
          ...subteam,
          EmployeeName: employee
            ? `${employee.employee_first_name} ${employee.employee_last_name}`
            : "Unknown Employee",
          TeamName: teamDetail ? teamDetail.TeamName : "Unknown Team",
        };
      });
      console.log("Subteam Data->>", subteamData);
      // Update tasks state with the enriched data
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


  // Fetch employees data from the API
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/emp"
      );
      console.log(response);
      const employeeData = response.data.employees
        .filter((emp) => emp.employee_role === "E") // Filter only employees with role "E"
        .map((emp) => ({
          Employee_id: emp.employee_id,
          EmployeeName: `${emp.employee_first_name} ${emp.employee_last_name}`, // Full name
        }));
      console.log("Filtered employees:", employeeData);
      setEmployees(employeeData);
    } catch (error) {
      console.error("Error fetching employee data:", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchEmployees();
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
    setFormData({
      subteam_id: st.SubTeamId,
      subteam_teammaster_id: st.SubTeamMasterId,
      subteam_employee_id: st.SubTeamEmployeeId,
    });


    setEditMode(true); // Enable edit mode
    setIsModalOpen(true); // Open modal with pre-filled data
  };


  //delete
  const handleDelete = async (st) => {
    const subteam_id = st.SubTeamId;
    if (!subteam_id) {
      toast.error("Invalid subteam ID. Please try again.");
      return;
    }
    const confirmed = window.confirm(
      "Are you sure you want to delete this subteam?"
    );
    if (!confirmed) return;
    try {
      const response = await axios.delete(
        `https://aligndesk.dropyourbusiness.com/api/subteam/delete/${subteam_id}`
      );
      console.log("response", response);
      if (response.status === 200) {
        // Remove the deleted teams from the state
        toast.success("SubTeam deleted successfully!");
        console.log("success delete");
        const updatedSubTeams = subteam.filter(
          (item) => item.SubTeamId !== subteam_id
        );
        setSubTeam(updatedSubTeams); //update the subteams state after delete the subteams
        setFilteredSubteams(updatedSubTeams); //Ensure filtered list is also updated // Page Referace when delete data
      }
    } catch (error) {
      console.error("Error deleting SubTeam:", error);
      toast.error("An error occurred while deleting the SubTeam.");
    }
  };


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


    if (Object.keys(errors).length > 0) {
      setErrors(errors); // Set errors in state for display
      return; // Stop the submission
    }


    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/subteam/update/${formData.subteam_id}`
        : "https://aligndesk.dropyourbusiness.com/api/subteam/add";


      const method = editMode ? "put" : "post";


      await axios({
        method,
        url,
        data: formData,
      });
      toast.success(
        editMode
          ? "SubTeam updated successfully!"
          : "SubTeam added successfully!"
      );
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
    {
      Header: "Team",
      // accessor: "SubTeamMasterId",
      accessor: "TeamName", // Use TeamName here
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A"),
    },
    {
      Header: "Employee",
      // accessor: "SubTeamEmployeeId",
      accessor: "EmployeeName", // Use EmployeeName here
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A"),
    },
  ];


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
          marginLeft: "15%",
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
        <TableOne
          columns={columns}
          data={filteredSubteam.slice().reverse()}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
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
                <TextField
                  select
                  label="Employee"
                  name="subteam_employee_id"
                  value={formData.subteam_employee_id}
                  error={!!errors.subteam_employee_id}
                  helperText={errors.subteam_employee_id}
                  onChange={handleInputChange}
                  fullWidth
                  style={{ width: "190px" }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        style={{ color: "black" }}
                      >
                        <FaUser />
                      </InputAdornment>
                    ),
                  }}
                >
                  <MenuItem value="">Select Employee</MenuItem>
                  {employee.map((employeeData) => (
                    <MenuItem
                      key={employeeData.Employee_id}
                      value={employeeData.Employee_id} // Use employee ID for submission
                    >
                      {employeeData.EmployeeName}
                    </MenuItem>
                  ))}
                </TextField>
              </div>
            </div>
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





