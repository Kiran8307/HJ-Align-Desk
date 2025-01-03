import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";

const Project = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companyMap, setCompanyMap] = useState({});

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

      // Get unique company IDs
      const uniqueCompanyIds = [...new Set(projectData.map((p) => p.company_id))];

      // Fetch company names for each unique company ID
      const companyPromises = uniqueCompanyIds.map((id) =>
        axios.get(`https://aligndesk.dropyourbusiness.com/api/company/${id}`)
      );
      const companyResponses = await Promise.all(companyPromises);

      // Map company IDs to company names
      const companyMap = {};
      companyResponses.forEach((res) => {
        const company = res.data.company;
        companyMap[company.company_id] = company.company_name;
      });

      setCompanyMap(companyMap);

      // Add company name to each project
      const projectsWithCompanyName = projectData.map((project) => ({
        ...project,
        companyName: companyMap[project.company_id],
      }));

      setProjects(projectsWithCompanyName);
    } catch (error) {
      console.error("Error fetching project or company data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    // { Header: "Project Id", accessor: "id" },
    { Header: "Company Name", accessor: "companyName" },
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
     <div className="page-head" 
                 style={{
                   display: "flex",
                   alignItems: "center",
                   justifyContent: "space-between",
                   fontSize:"10px",
                   marginLeft: "15%",
                   marginRight:"2%"
                 }}>
                 <h1>
                   <FaUserTie /> Project
                 </h1>
                 <button style={{width: "150px",
                 padding: "10px",
                 border: "none",
                 borderRadius: "5px", 
                 background:  "#669999",
                 fontSize: "16px",
                 color: "#fff",
                 cursor: "pointer"}}>+Add Task</button>
                   </div>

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
