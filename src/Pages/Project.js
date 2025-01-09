import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";

const Project = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companyMap, setCompanyMap] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [company, setCompany] = useState([]);

  const [formData, setFormData] = useState({
    project_company_id: "",
    project_name: "",
    project_description: "",
    project_priority: "",
    project_duration: "",
    project_isstart: "",
    project_iscompleted: "",
    project_isactive: true,
    project_status: "",
    project_attach_file: "",
  });

  const [editMode, setEditMode] = useState(false); // Edit mode flag


  // Fetch Company data from the API
  const fetchCompany = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/company"
      );
      const companyData = response.data.company.map((company) => ({
        CompanyId:company.company_id,
        CompanyName: company.company_name,
      }));
      console.log("company-->", companyData.CompanyName);
      setCompany(companyData);
    } catch (error) {
      console.error("Error fetching company data:", error);
      //   toast.error("Error fetching employee data.");
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchCompany();
  }, []);

  // Fetch project data from the API
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/projects"
      );

      const projectData = response.data.project.map((pro) => ({
        id: pro.project_id,
        company_id: pro.project_company_id,
        ProjectName: pro.project_name,
        ProjectDescription: pro.project_description,
        ProjectPriority: pro.project_priority,
        ProjectDuration: pro.project_duration,
        ProjectIsStart: pro.project_isstart,
        ProjectIsCompleted: pro.project_iscompleted,
        ProjectIsActive: pro.project_isactive,
        ProjectStatus: pro.project_status,
        ProjectAttachFile: pro.project_attach_file,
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openModal = (project = null) => {
    if (project) {
      setFormData(project);
      // setEditMode(true);
    } else {
      setFormData({
        project_company_id: "",
        project_name: "",
        project_description: "",
        project_priority: "",
        project_duration: "",
        project_isstart: "",
        project_iscompleted: "",
        project_isactive: true,
        project_status: "",
        project_attach_file: "",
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
        ? `https://aligndesk.dropyourbusiness.com/api/project/update/${formData.project_id}`
        : "https://aligndesk.dropyourbusiness.com/api/project/add";

      const method = editMode ? "put" : "post";

      await axios({
        method,
        url,
        data: formData,
      });

      fetchProjects(); // Refresh data
      closeModal();
    } catch (error) {
      console.error("Error submitting data:", error);
    }
  };

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    // { Header: "Project Id", accessor: "id" },
    { Header: "Company Name", accessor: "company_id" },
    { Header: "Project Name", accessor: "ProjectName" },
    { Header: "Project Description", accessor: "ProjectDescription" },
    { Header: "Project Priority", accessor: "ProjectPriority" },
    { Header: "Project Duration", accessor: "ProjectDuration" },
    { Header: "Project IsStart", accessor: "ProjectIsStart" },
    { Header: "Project IsCompleted", accessor: "ProjectIsCompleted" },
    {
      Header: "Project IsActive",
      accessor: "ProjectIsActive",
      Cell: ({ value }) => (value ? "Active" : "Inactive"),
    },
    { Header: "Project Status", accessor: "ProjectStatus" },
    { Header: "Project AttachFile", accessor: "ProjectAttachFile" },
  ];

  return (
    <div className="project-page">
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
          <FaUserTie /> Project
        </h1>
        <button className="add-button" onClick={() => openModal()}>
          +Add Project
        </button>
      </div>

      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={projects.slice().reverse()} />
      )}

      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Project Form"
        className="add-employee-modal"
        style={{
          content: {
            width: "620px",
          },
        }}
      >
        <h2>{editMode ? "Edit Project" : "Add Project"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-main">
            <div className="form-left">
              <label>
                Project Company Name:
                <select
                  type="text"
                  name="project_company_id"
                  value={formData.project_company_name}
                  onChange={handleInputChange}  >
                <option value="">Select Company Name</option>
                {company.map((company) => (
                    <option key={company.CompanyId} value={company.CompanyId}>
                      {company.CompanyName}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Project Name:
                <input
                  type="text"
                  name="project_name"
                  value={formData.project_name}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Project Description:
                <input
                  type="text"
                  name="project_description"
                  value={formData.project_description}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Project Priority:
                <select
                  name="project_priority"
                  value={formData.project_priority}
                  onChange={handleInputChange}
                >
                  <option value="">Select Priority</option>
                  <option value="Heigh">Heigh</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                </select>
              </label>

              <label>
                Project Duration:
                <input
                  type="date"
                  name="project_duration"
                  value={formData.project_duration}
                  onChange={handleInputChange}
                />
              </label>
            </div>
            <div className="form-right">
              <label>
                Project Start Date:
                <input
                  type="date"
                  name="project_isstart"
                  value={formData.project_isstart}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Project Completed Date:
                <input
                  type="date"
                  name="project_iscompleted"
                  value={formData.project_iscompleted}
                  onChange={handleInputChange}
                />
              </label>

              {/* <label>
                Project IsActive:
                <input
                  type="type"
                  name="project_isactive"
                  value={formData.project_isactive}
                  onChange={handleInputChange}
                />
              </label> */}

              <label>
                Project Status:
                <select
                  name="project_status"
                  value={formData.project_status}
                  onChange={handleInputChange}
                >
                  <option value="">Select Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Hold">Hold</option>
                  <option value="Progressing">Progressing</option>
                </select>
              </label>
              <label>
                Attach File:
                <input
                  type="file"
                  name="project_attach_file"
                  value={formData.project_attach_file}
                  onChange={handleInputChange}
                />
              </label>
            </div>
          </div>
          <div className="all-button-form">
            <button type="submit" className="add-button">
              {editMode ? "Save Changes" : "Add Project"}
            </button>
            <button type="button" className="add-button" onClick={closeModal}>
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Project;
