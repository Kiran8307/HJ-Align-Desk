import { useEffect, useState } from "react";
import React from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaSearch } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";
import { TextField, MenuItem } from "@mui/material";
// import { Upload, message, Modal as AntdModal } from "antd";
// import { InboxOutlined } from "@ant-design/icons";
import { InputAdornment } from "@mui/material";
import { MdGroups } from "react-icons/md";
import { AiOutlineProject } from "react-icons/ai";
// import { HiUserGroup } from "react-icons/hi";
import { Multiselect } from "multiselect-react-dropdown";
import { ToastContainer, toast } from "react-toastify";


const Team = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [project, setProjects] = useState([]);
  const [employee, setEmployees] = useState([]);
  const [errors, setErrors] = useState({}); //error show state
  const [filteredTeam, setFilteredTeam] = useState([]); // For search functionality
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const [formData, setFormData] = useState({
    // team_id: "",
    team_project_id: "",
    team_employee_id: [],
    // team_employee_id: "",
    team_name: "",
    team_isactive: true,
  });


  const [editMode, setEditMode] = useState(false); // Edit mode flag


  // Fetch project data from the API
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/projects"
      );
      console.log("response-->", response);
      const projectData = response.data.project.map((pro) => ({
        ProjectId: pro.project_id,
        ProjectName: pro.project_name,
      }));
      console.log("projectData-->", projectData);
      setProjects(projectData);
    } catch (error) {
      console.error("Error fetching project or company data:", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchProjects();
  }, []);


  //multiselectField
  const handleMultiselectChange = (selectedList) => {
    setFormData({
      ...formData,
      team_employee_id: selectedList.map((item) => item.Employee_id),
    });
  };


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
      const teamData = response.data.team.map((t) => ({
        TeamId: t.team_id,
        TeamProjectID: t.team_project_id,
        TemEmpId: t.team_employee_id,
        TeamName: t.team_name,
        TeamIsActive: t.team_isactive,
      }));


      // Fetch the projects
      const projectResponse = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/projects"
      );
      const projectData = projectResponse.data.project;


      // Fetch the employees
      const employeeResponse = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/emp"
      );
      const employeeData = employeeResponse.data.employees;


      // Map team data with the corresponding project name and employee name
      const teamDataWithDetails = teamData.map((team) => {
        // const employeeIds = Array.isArray(team.TemEmpId)
        //   ? team.TemEmpId
        //   : [team.TemEmpId]; // Ensure it's an array
        // return {
        //   ...team,
        //   TeamEmployeeIds: employeeIds, // Store it as an array
        // };


        // Find the corresponding project
        const project = projectData.find(
          (proj) => proj.project_id === team.TeamProjectID
        );


        // Find the corresponding employee
        const employee = employeeData.find(
          (emp) => emp.employee_id === team.TemEmpId
        );
        return {
          ...team,
          ProjectName: project ? project.project_name : "Unknown Project",
          EmployeeName: employee
            ? `${employee.employee_first_name} ${employee.employee_last_name}`
            : "Unknown Employee",
        };
      });
      console.log("employee-->", employee);
      console.log(
        "Team with Project Names and Employee Names -->",
        teamDataWithDetails
      );
      setTeam(teamDataWithDetails);
    } catch (error) {
      console.error("Error Fetching Team, Project, or Employee Data: ", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchTeams();
  }, []);


  //edit
  const handleEdit = (t) => {
    setFormData({
      team_id: t.TeamId,
      team_project_id: t.TeamProjectID,
      team_employee_id: t.TemEmpId,
      team_name: t.TeamName,
      team_isactive: t.TeamIsActive,
    });


    setEditMode(true); // Enable edit mode
    setIsModalOpen(true); // Open modal with pre-filled data
  };


  //delete
  const handleDelete = async (t) => {
    const team_id = t.id;
    if (!team_id) {
      toast.error("Invalid team ID. Please try again.");
      return;
    }
    const confirmed = window.confirm(
      "Are you sure you want to delete this team?"
    );
    if (!confirmed) return;
    try {
      const response = await axios.delete(
        `https://aligndesk.dropyourbusiness.com/api/team/delete/${team_id}`
      );
      console.log("response", response);
      if (response.status === 200) {
        // Remove the deleted teams from the state
        toast.success("Team deleted successfully!");
        console.log("success delete");
        const updatedTeams = team.filter((item) => item.TeamId !== team_id);
        setTeam(updatedTeams); //update the teams state after delete the teams
      }
    } catch (error) {
      console.error("Error deleting Team:", error);
      toast.error("An error occurred while deleting the Team.");
    }
  };


  // Search filter function
  const handleSearchChange = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    const filtered = team.filter((t) => {
      return (
        t.TeamName.toLowerCase().includes(value) ||
        t.TemEmpId.toLowerCase().includes(value) ||
        t.TeamProjectID.toLowerCase().includes(value)
      );
    });
    setFilteredTeam(filtered); // Initialize filtered data
  };


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };


  const openModal = (teamData = null) => {
    if (teamData) {
      setFormData(teamData);
      // setEditMode(true);
    } else {
      setFormData({
        team_id: "",
        team_project_id: "",
        team_employee_id: "",
        team_name: "",
        team_isactive: true,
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
      if (!formData.team_name) {
        newErrors.team_name = "Team name is required.";
      }


      if (!formData.team_project_id) {
        newErrors.team_project_id = "Project name is required.";
      }


      if (!formData.team_employee_id) {
        newErrors.team_employee_id = "Employee name is required.";
      }
      return newErrors;
    };


    const errors = validateForm();
    console.log("formData.team_employee_id:", formData.team_employee_id); // Log the value


    if (Object.keys(errors).length > 0) {
      setErrors(errors); // Set errors in state for display
      return; // Stop the submission
    }
    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/team/update/${formData.team_id}`
        : "https://aligndesk.dropyourbusiness.com/api/team/add";


      const method = editMode ? "put" : "post";


      await axios({
        method,
        url,
        data: formData,
      });
      toast.success(
        editMode ? "Team updated successfully!" : "Team added successfully!"
      );
      fetchTeams(); // Refresh data
      closeModal();
      setErrors({}); // Clear errors after successful submission
    } catch (error) {
      console.error("Error submitting data:", error);
      toast.error("Failed to submit data. Please try again.");
    }
  };


  //Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    { Header: "Team Name", accessor: "TeamName" },
    {
      Header: "Project Name",
      accessor: "ProjectName",
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A"),
    },
    {
      Header: "Employee Name",
      accessor: "EmployeeName",
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A"),
    },
    {
      Header: "Active",
      accessor: "TeamIsActive",
      Cell: ({ value }) => (value ? "Active" : "Inactive"),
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
          <MdGroups /> Team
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
          data={filteredTeam.slice().reverse()}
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
            width: "400px", //////ujghyjhjj
          },
        }}
      >
        <h2>{editMode ? "Edit Team" : "Add Team"}</h2>


        <form className="team-form" onSubmit={handleSubmit}>
          <div className="form-container">
            {/* Row 1 */}
            <div className="form-row-team">
              <TextField
                label="Team Name"
                name="team_name"
                value={formData.team_name}
                error={!!errors.team_name}
                helperText={errors.team_name}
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


              <TextField
                select
                label="Project Name"
                name="team_project_id"
                value={formData.team_project_id}
                error={!!errors.team_project_id}
                helperText={errors.team_project_id}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <AiOutlineProject />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="">Select Project</MenuItem>
                {project.map((project) => (
                  <MenuItem key={project.ProjectId} value={project.ProjectId}>
                    {project.ProjectName}
                  </MenuItem>
                ))}
              </TextField>


              <Multiselect
                options={employee || []} // Options for the dropdown
                selectedValues={employee.filter((item) =>
                  formData.team_employee_id.includes(item.Employee_id)
                )} // The selected values based on the `team_employee_id` array
                displayValue="EmployeeName" // Value to display in the dropdown
                onSelect={handleMultiselectChange} // When the user selects an item
                onRemove={handleMultiselectChange} // When the user removes an item
                showCheckbox={true} // Show checkboxes
                value={formData.team_employee_id}
                error={!!errors.team_employee_id}
                placeholder="Select Employee"
                avoidHighlightFirstOption={true}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaUser />
                    </InputAdornment>
                  ),
                }}
              />
            </div>
          </div>


          <div className="all-button-form">
            <button type="submit">{editMode ? "Save Changes" : "Add"}</button>
            <button type="button" onClick={closeModal} className="close-button">
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Team;





