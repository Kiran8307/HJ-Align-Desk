import React, { useEffect, useState } from "react";
import { FileText, CheckCircle } from "lucide-react";
import "./../style/common.css";

const TaskUpdate = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get the 'user' JSON string from localStorage
    let userJson = localStorage.getItem("user");

    // Parse the JSON string to a JavaScript object
    let user = JSON.parse(userJson);

    // Access the 'id' from the user object
    let userId = user.id;

    // Log the id to the console
    console.log(userId);
    // Assuming the user ID is stored in localStorage
    fetch(`https://aligndesk.dropyourbusiness.com/api/task/employee/${userId}`)
      .then((response) => response.json())
      .then((data) => {
        setTasks(data.task);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading tasks...</p>;

  return (
    <div className="task-container">
      {tasks.map((task) => (
        <div key={task.project_task_id} className="task-card">
          <div className="task-card-header">
            <h3>{task.project_task_title}</h3>
            <span className="status">{task.project_task_status}</span>
          </div>
          <p className="task-description">{task.project_task_Description}</p>
          <div className="task-details">
            <div>
              <strong>Assigned By:</strong> {task.project_task_assignby}
            </div>
            <div>
              <strong>Priority:</strong> {task.project_task_priority}
            </div>
            <div>
              <strong>Duration:</strong> {task.project_task_duration}
            </div>
          </div>
          <div className="task-footer">
            <button className="mark-complete-btn">
              <CheckCircle size={20} /> Mark Complete
            </button>
            {task.project_task_attach_file && (
              <a href="#" className="attachment-link">
                <FileText size={20} /> View Attachment
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskUpdate;
