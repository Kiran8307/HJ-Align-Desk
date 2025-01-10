import { useEffect, useState } from "react";
import React from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";

const TaskPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [project, setProject] = useState([]);
  const [employee, setEmployees] = useState([]);

  const userData = JSON.parse(localStorage.getItem("user"));  //get id from local storage
  const userId = userData.id;
  console.log("userId-->",userId)

  const [formData, setFormData] = useState({
    project_task_project_id: "",
    project_task_assignto: null,
    project_task_assignby: null,
    project_task_priority: "",
    project_task_title: "",
    project_task_Description: "",
    project_task_duration: "",
    project_task_isstart: "",
    project_task_iscompleted: "",
    project_task_isactive: true,
    project_task_status: "Pending",
    project_task_attach_file: "",
  });

  const [editMode, setEditMode] = useState(false); // Edit mode flag

  // const userId = localStorage.getItem("id");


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


  // Fetch Project data from the API
  const fetchProject = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/projects"
      );
      const projectData = response.data.project.map((project) => ({
        ProjectId:project.project_id,
        ProjectName: project.project_name,
      }));
      console.log("project-->", projectData.ProjectName);
      setProject(projectData);
    } catch (error) {
      console.error("Error fetching project data:", error);
      //   toast.error("Error fetching employee data.");
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchProject();
  }, []);


  //featch Task data frome the API
// Fetch Task data and map with project and employee data
const fetchTasks = async () => {
  setLoading(true);
  try {
    // Fetch task data
    const response = await axios.get("https://aligndesk.dropyourbusiness.com/api/tasks");
    const taskData = response.data.task.map((t) => ({
      TaskId: t.project_task_id,
      ProjectId: t.project_task_project_id,
      TaskAssignTo: t.project_task_assignto,
      TaskAssignBy: t.project_task_assignby,
      Priority: t.project_task_priority,
      TaskTitle: t.project_task_title,
      TaskDescription: t.project_task_Description,
      TaskDuration: t.project_task_duration,
      TaskIsStart: t.project_task_isstart,
      TaskIsCompleted: t.project_task_iscompleted,
      TaskIsActive: t.project_task_isactive,
      TaskStatus: t.project_task_status,
      TaskFile: t.project_task_attach_file,
    }));

    // Fetch project data
    const projectResponse = await axios.get("https://aligndesk.dropyourbusiness.com/api/projects");
    const projectData = projectResponse.data.project;

    // Fetch employee data
    const employeeResponse = await axios.get("https://aligndesk.dropyourbusiness.com/api/emp");
    const employeeData = employeeResponse.data.employees;

    // Map task data with project and employee details
    const teamDataWithDetails = taskData.map((task) => {
      // Find the corresponding project
      const project = projectData.find((proj) => proj.project_id === task.ProjectId);
      // Find the corresponding employee
      const employee = employeeData.find((emp) => emp.employee_id === task.TaskAssignTo);

      // Return enriched task data
      return {
        ...task,
        ProjectName: project ? project.project_name : "Unknown Project",
        EmployeeName: employee
          ? `${employee.employee_first_name} ${employee.employee_last_name}`
          : "Unknown Employee",
      };
    });

    // Update tasks state with the enriched data
    setTasks(teamDataWithDetails);
  } catch (error) {
    console.error("Error fetching task, project or employee data:", error);
  }
  setLoading(false);
};

useEffect(() => {
  fetchTasks();
}, []);


  useEffect(() => {
    fetchTasks();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openModal = (taskData = null) => {
    if (taskData) {
      setFormData(taskData);
      setEditMode(true);
    } else {
      setFormData({
        project_task_project_id: "",
        project_task_assignto: null,
        project_task_assignby: null,
        project_task_priority: "",
        project_task_title: "",
        project_task_Description: "",
        project_task_duration: "",
        project_task_isstart: "",
        project_task_iscompleted: "",
        project_task_isactive: true,
        project_task_status: "Pending",
        project_task_attach_file: "",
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
        ? `https://aligndesk.dropyourbusiness.com/api/task/edit/${formData.project_task_id}`
        : "https://aligndesk.dropyourbusiness.com/api/task/add";

      const method = editMode ? "put" : "post";

      await axios({
        method,
        url,
        data: formData,
      });

      fetchTasks(); // Refresh data
      closeModal();
    } catch (error) {
      console.error("Error submitting data:", error);
    }
  };

  //Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    // { Header: "TaskId", accessor: "TaskId" },
    { Header: "Project Name", accessor: "ProjectName" },
    { Header: "Task Assign To", accessor: "EmployeeName" },
    // { Header: "TaskAssignBy", accessor: "TaskAssignBy" },
    { Header: "Priority", accessor: "Priority" },
    { Header: "TaskTitle", accessor: "TaskTitle" },
    { Header: "TaskDescription", accessor: "TaskDescription" },
    { Header: "TaskDuration", accessor: "TaskDuration" },
    { Header: "TaskIsStart", accessor: "TaskIsStart" },
    { Header: "TaskIsCompleted", accessor: "TaskIsCompleted" },
    {
      Header: "TaskIsActive",
      accessor: "TaskIsActive",
      Cell: ({ value }) => (value ? "Active" : "Inactive"),
    },
    { Header: "TaskStatus", accessor: "TaskStatus" },
    { Header: "TaskFile", accessor: "TaskFile" },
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
          <FaUserTie /> Task
        </h1>
        <button className="add-button"
          onClick={() => openModal()}
        >
          + Add
        </button>
      </div>
      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={tasks.slice().reverse()} />
      )}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Task Form"
        className="add-task-modal"
        shouldCloseOnOverlayClick={false}
        style={{
          content: {
            width: "550px",
          },
        }}
      >
        <h2>{editMode ? "Edit Task" : "Add Task"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-main">
            
            <div className="task-form-title">
              <label>
                Task Title:
                <input
                  type="text"
                  name="project_task_title"
                  value={formData.project_task_title}
                  onChange={handleInputChange}
                />
              </label>
            
              <label>
                Project Name:
                <select
                  type="number"
                  name="project_task_project_id"
                  value={formData.project_task_project_id}
                  onChange={handleInputChange}
                >
                  <option value="">Select Project</option>
                  {project.map((project) => (
                    <option key={project.ProjectId} value={project.ProjectId}>
                      {project.ProjectName}
                    </option>
                  ))}
                </select>
              </label>
              </div>

              <div className="task-assign-to">
              <label>
                Assign To:
                <select
                  name="project_task_assignto"
                  value={formData.project_task_assignto}
                  onChange={handleInputChange}
                >
                  <option value="">Select Employee</option>
                  {employee.map((employees) => (
                    <option key={employees.Employee_id} value={employees.Employee_id}>
                      {employees.FirstName}{employees.LastName}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Priority:
                <select
                  name="project_task_priority"
                  value={formData.project_task_priority}
                  onChange={handleInputChange}
                >
                  <option value="">Select Priority</option>
                  <option value="Heigh">Heigh</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </label>
              </div>

              <div className="task-duration">
              <label>
                Task Duration:
                <input
                  type="date"
                  name="project_task_duration"
                  value={formData.project_task_duration}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Start:
                <input
                  type="date"
                  name="project_task_isstart"
                  value={formData.project_task_isstart}
                  onChange={handleInputChange}
                />
              </label>
              </div>

              <div className="task-description">
              <label>
              Description:
                  <textarea style={{height:"80px"}}  name="project_task_Description"
                  value={formData.project_task_Description}
                  onChange={handleInputChange}>
                  </textarea>                
              </label>
              </div>

              <div className="task-attach">
              <label>
                Attach File:
                <input
                  type="file"
                  name="project_task_attach_file"
                  value={formData.project_task_attach_file}
                  onChange={handleInputChange}
                />
              </label>
              </div>

              {/* <label>
                Assign By:
                <select
                  name="project_task_assignby"
                  value={formData.project_task_assignby}
                  onChange={handleInputChange}
                >
                  <option value="">Select Manager</option>
                  {employee.map((employees) => (
                    <option key={employees.Employee_id} value={employees.Employee_id}>
                      {employees.FirstName}
                    </option>
                  ))}
                </select>
              </label> */}          

              {/* <label>
                Status:
                <select
                  name="project_task_status"
                  value={formData.project_task_status}
                  onChange={handleInputChange}
                >
                  <option value="">Select Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Hold">Hold</option>
                  <option value="Progressing">Progressing</option>
                </select>
              </label> */}
              {/* <label>
                Completed:
                <input
                  type="date"
                  name="project_task_iscompleted"
                  value={formData.project_task_iscompleted}
                  onChange={handleInputChange}
                />
              </label> */}
              {/* <label>
                IsActive:
                <input
                  type="text"
                  name="project_task_isactive"
                  value={formData.project_task_isactive}
                  onChange={handleInputChange}
                />
              </label> */}
           </div>

          <div className="all-button-form">
            <button type="submit">
              {editMode ? "Save Changes" : "Add"}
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

export default TaskPage;
