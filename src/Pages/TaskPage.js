import { useEffect, useState } from 'react';
import React from 'react'
import axios from 'axios';
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";

const TaskPage = () => {
    const [tasks,setTasks]=useState([]);
    const [loading,setLoading]=useState(true);
     const [isModalOpen, setIsModalOpen] = useState(false);
      const [formData, setFormData] = useState({

        project_task_project_id:"",
        project_task_assignto:"",
        project_task_assignby:"",
        project_task_priority:"",
        project_task_title:"",
        project_task_Description:"",
        project_task_duration:"",
        project_task_isstart:"",
        project_task_iscompleted:"",
        project_task_isactiv:"",
        project_task_status:"",
        project_task_attach_file:""
    });

    const [editMode, setEditMode] = useState(false); // Edit mode flag
    //featch Task data frome the API
    const fetchTasks= async()=>{
        setLoading(true);
        try {
            const response = await axios.get("https://aligndesk.dropyourbusiness.com/api/tasks");
            const taskData=response.data.task.map((t)=>({
            TaskId:t.project_task_id,
            ProjectId:t.project_task_project_id,
            TaskAssignTo:t.project_task_assignto,
            TaskAssignBy:t.project_task_assignby,
            Priority:t.project_task_priority,
            TaskTitle:t.project_task_title,
            TaskDescription:t.project_task_Description,
            TaskDuration:t.project_task_duration,
            TaskIsStart:t.project_task_isstart,
            TaskIsCompleted:t.project_task_iscompleted,
            TaskIsActive:t.project_task_isactive,
            TaskStatus:t.project_task_status,
            TaskFile:t.project_task_attach_file,
            }));
            console.log("task-->",taskData)
            setTasks(taskData);
        } catch (error) {
            console.error("Error Ferching Employee Data: ",error);
        }
        setLoading(false);
    }

useEffect(()=>{
    fetchTasks();
},[]);

const handleInputChange = (e) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};

const openModal = (employee = null) => {
  if (employee) {
    setFormData(employee);
    setEditMode(true);
  } else {
    setFormData({
      project_task_project_id:"",
      project_task_assignto:"",
      project_task_assignby:"",
      project_task_priority:"",
      project_task_title:"",
      project_task_Description:"",
      project_task_duration:"",
      project_task_isstart:"",
      project_task_iscompleted:"",
      project_task_isactiv:"",
      project_task_status:"",
      project_task_attach_file:""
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
      ? `https://aligndesk.dropyourbusiness.com/api/emp/edit/${formData.Employee_id}`
      : "https://aligndesk.dropyourbusiness.com/api/emp/add";

    const method = editMode ? "put" : "post";

    await axios({
      method,
      url,
      data: formData,
    });

    // fetchManagers(); // Refresh data
    closeModal();
  } catch (error) {
    console.error("Error submitting data:", error);
  }
};

//Table columns
const columns=[
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    { Header: "TaskId", accessor: "TaskId"},
    { Header: "ProjectId", accessor: "ProjectId"},
    { Header: "TaskAssignTo", accessor: "TaskAssignTo"},
    { Header: "TaskAssignBy", accessor: "TaskAssignBy"},
    { Header: "Priority", accessor: "Priority"},
    { Header: "TaskTitle", accessor: "TaskTitle"},
    { Header: "TaskDescription", accessor: "TaskDescription"},
    { Header: "TaskDuration", accessor: "TaskDuration"},
    { Header: "TaskIsStart", accessor: "TaskIsStart"},
    { Header: "TaskIsCompleted", accessor: "TaskIsCompleted"},
    { Header: "TaskIsActive", accessor: "TaskIsActive"},
    { Header: "TaskStatus", accessor: "TaskStatus"},
    { Header: "TaskFile", accessor: "TaskFile"},
];
  return (
    <div>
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
              <FaUserTie /> Task
            </h1>
            <button style={{width: "150px",
            padding: "10px",
            border: "none",
            borderRadius: "5px", 
            background:  "#669999",
            fontSize: "16px",
            color: "#fff",
            cursor: "pointer"}}>+Add SubTask</button>
              </div>
    {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={tasks.slice().reverse()} />
      )}
    </div>
  )
}

export default TaskPage
