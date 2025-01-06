import { useEffect, useState } from "react";
import React from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";

const Team = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [project, setProjects] = useState([]);
  const [employee, setEmployees]  = useState([]);

  const [formData, setFormData] = useState({
    team_id: "",
    team_project_id: null,
    team_employee_id: null,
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

      const projectData = response.data.project.map((pro) => ({
        id: pro.project_id,
        ProjectName: pro.project_name,
       
      }));

      setProjects(projectData);
    } catch (error) {
      console.error("Error fetching project or company data:", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchProjects();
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
          FirstName: emp.employee_first_name,
          MiddleName: emp.employee_middle_name,
          LastName: emp.employee_last_name,
       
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


  //featch Team data frome the API
  const fetchTeams = async () => {
    setLoading(true);
    try {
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
      console.log("team-->", teamData);
      setTeam(teamData);
    } catch (error) {
      console.error("Error Ferching Employee Data: ", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openModal = (teamData = null) => {
    if (teamData) {
      setFormData(teamData);
      setEditMode(true);
    } else {
      setFormData({
        team_id: "",
        team_project_id: null,
        team_employee_id: null,
        team_name: "",
        team_isactive: true,
      });
      setEditMode(false);
    }
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/team/edit/${formData.team_id}`
        : "https://aligndesk.dropyourbusiness.com/api/team/add";

      const method = editMode ? "put" : "post";

      await axios({
        method,
        url,
        data: formData,
      });

      fetchTeams(); // Refresh data
      closeModal();
    } catch (error) {
      console.error("Error submitting data:", error);
    }
  };

  //Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    { Header: "Team Id", accessor: "TeamId" },
    {
      Header: "Team Project ID",
      accessor: "TeamProjectID",
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A"),
    },
    {
      Header: "Team Emp Name",
      accessor: "TemEmpId",
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A"),
    },

    { Header: "Team Name", accessor: "TeamName" },
    {
      Header: "IsActive",
      accessor: "TeamIsActive",
      Cell: ({ value }) => (value ? "Active" : "Inactive"),
    },
  ];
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
          <FaUserTie /> Team
        </h1>
        <button
          style={{
            width: "150px",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            background: "#669999",
            fontSize: "16px",
            color: "#fff",
            cursor: "pointer",
          }}
          onClick={() => openModal()}
        >
          +Add Team
        </button>
      </div>
      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={team.slice().reverse()} />
      )}

      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Team Form"
        className="add-team-modal"
        style={{
          content: {
            width: "400px",
          },
        }}
      >
        <h2>{editMode ? "Edit Team" : "Add Team"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-main">
            <div className="form-left">
              <label>
                Team Name:
                <input
                  type="text"
                  name="team_name"
                  value={formData.team_name}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Team Project Id:
                <select
                  name="team_project_id"
                  value={formData.team_project_id}
                  onChange={handleInputChange}
                >
                  <option value="">Select Project</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="4">4</option>
                </select>
              </label>
              <label>
                Team Employee Id:
                <select
                  type="text"
                  name="team_employee_id"
                  value={formData.team_employee_id}
                  onChange={handleInputChange}
                >
                  <option value="">Select Employee</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="4">4</option>
                </select>
              </label>
              {/* <label>
                IsActive:
                <input
                  type="text"
                  name="team_isactive"
                  value={formData.team_isactive}
                  onChange={handleInputChange}
                />
              </label>              */}
            </div>
          </div>

          <div className="all-button-form">
            <button type="submit">
              {editMode ? "Save Changes" : "Add Team"}
            </button>
            <button type="button" onClick={closeModal}>
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Team;
