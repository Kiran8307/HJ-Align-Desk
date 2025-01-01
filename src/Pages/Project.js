import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";


const Project = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch project data from the API
  const fetchProjects = async () => {
    setLoading(true); 
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/projects"
      );
     
      const projectData = response.data.project.map((pro) => ({
        id: pro.project_id,
        Company_id:pro.project_company_id,
        ProjectName:pro.project_name,
        ProjectDescription:pro.project_description,
        ProjectPriority:pro.project_priority,
        ProjectDuration:pro.project_duration,
        ProjectIsStart:pro.project_isstart,
        ProjectIsCompleted:pro.project_iscompleted,
        ProjectIsActive:pro.project_isactive,
        ProjectStatus:pro.project_status,
        ProjectAttachFile:pro.project_attach_file,
       
      }));
      setProjects(projectData);
    } catch (error) {
      console.error("Error fetching project data:", error);
    //   toast.error("Error fetching project data.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    { Header: "Project Id", accessor:"id"},
    { Header: "Company Id", accessor:"Company_id"},
    { Header: "Project Name", accessor: "ProjectName" },
    { Header: "Project Description", accessor: "ProjectDescription" },
    { Header: "Project Priority", accessor: "ProjectPriority" },
    { Header: "Project Duration", accessor: "ProjectDuration" },
    { Header: "Project IsStart", accessor: "ProjectIsStart" },
    { Header: "Project IsCompleted", accessor: "ProjectIsCompleted" },
    {
      Header: "Project IsActive",
      accessor: "ProjectIsActive",
      Cell: ({ value }) => value ? "Active" : "Inactive" 
    },
    
    { Header: "Project Status", accessor: "ProjectStatus" },
    { Header: "Project AttachFile", accessor: "ProjectAttachFile" }
  ];

  return (
    <div className="project-page">
      {/* <ToastContainer /> */}
      <h1
        style={{
          display: "flex",
          textAlign: "center",
          gap: "6px",
          alignItems: "center",
          fontSize: "25px",
        }}
      >
        <FaUserTie /> Project
      </h1>

      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={projects.slice().reverse()} />
      )}
    </div>
  );
};

export default Project;


