import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Grid,
  Typography,
  Card,
  CardContent,
  CardActions,
  Divider,
  Dialog,
  DialogContent,
  DialogActions,
  Slider,
} from "@mui/material";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "../style/cards.css";

const TaskUpdate = () => {
  // State variables for managing UI and data
  const [open, setOpen] = useState(false); // Controls the task update dialog visibility
  const [progress, setProgress] = useState(""); // Stores progress percentage
  const [comment, setComment] = useState(""); // Stores comment input
  const [file, setFile] = useState(null); // Stores file upload
  const [loading, setLoading] = useState(true); // Loading state when fetching tasks
  const [tasks, setTasks] = useState([]); // Stores the list of tasks
  const [selectedTaskId, setSelectedTaskId] = useState(null); // Stores the selected task ID

  // Retrieve user data from local storage
  const userData = JSON.parse(localStorage.getItem("user"));
  const userId = userData?.id; // Get user ID from local storage

  // Fetch tasks assigned to the user
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/task/employee/${userId}`
      );

      // Transform API response into a structured format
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
      setTasks(taskData);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
    setLoading(false);
  };

  // Fetch tasks when the component loads
  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle File Upload
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Handle task update submission
  const handleSubmit = async () => {
    if (!comment.trim()) {
      alert("Please enter a comment before submitting.");
      return;
    }

    const payload = {
      task_ptm_id: selectedTaskId,
      task_Updateby: userId,
      task_progress: progress.toString(),
      task_comment: comment,
      task_isactive: true,
      task_attach_file: "", // Keeping it empty as in your example
    };

    try {
      const response = await fetch(
        "https://aligndesk.dropyourbusiness.com/api/subtask/add",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (response.ok) {
        toast.success("Data submitted successfully!");
        // alert("Data submitted successfully!");
        setOpen(false); // Close dialog
        fetchTasks(); // Refresh tasks
      } else {
        alert(`Failed to submit: ${result.message || "Unknown error"}`);
      }
    } catch (error) {
      alert("Error submitting data: " + error.message);
    }
  };

  // Render a task card with task details and update button
  const renderTaskCard = (task) => {
    return (
      <Card
        key={task.TaskId}
        className={`task-card task-status-${
          task.TaskStatus?.toLowerCase() || "default"
        }`}
      >
        <CardContent>
          <Typography variant="h6" fontWeight="bold">
            {task.TaskTitle}
          </Typography>

          <Typography variant="body2" color="textSecondary">
            Project: <strong>{task.ProjectId}</strong>
          </Typography>

          <Typography variant="subtitle2" color="textSecondary">
            Assigned By: <strong>{task.TaskAssignBy}</strong>
          </Typography>

          {/* Priority Badge */}
          <Box
            className={`priority-badge priority-${
              task.Priority?.toLowerCase() || "default"
            }`}
          >
            Priority: {task.Priority}
          </Box>

          <Typography variant="body2" color="textSecondary">
            Description: {task.TaskDescription}
          </Typography>

          <Typography variant="body2" color="textSecondary">
            Duration: {task.TaskDuration}
          </Typography>

          {/* Status with color */}
          <Typography
            variant="body2"
            className={`status-text status-${
              task.TaskStatus?.toLowerCase() || "default"
            }`}
          >
            Status: {task.TaskStatus}
          </Typography>

          {/* <input
            type="file"
            // onChange={handleFileChange}
            style={{ width: "100%", marginTop: "10px" }}
          /> */}

          {/* Display Attached Files */}
          {task.TaskFile && task.TaskFile.length > 0 && (
            <Box mt={2}>
              <Typography variant="body2" fontWeight="bold">
                Attachments:
              </Typography>
              {task.TaskFile.split(",").map((fileUrl, index) => {
                const fileExtension = fileUrl.split(".").pop().toLowerCase();
                const isImage = ["jpg", "jpeg", "png", "gif"].includes(
                  fileExtension
                );
                return (
                  <Box key={index} mt={1}>
                    {isImage ? (
                      <img
                        src={fileUrl.trim()}
                        alt="Attachment"
                        style={{
                          width: "100px",
                          height: "100px",
                          objectFit: "cover",
                          borderRadius: "5px",
                        }}
                      />
                    ) : (
                      <a
                        href={fileUrl.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        📄 View Document
                      </a>
                    )}
                  </Box>
                );
              })}
            </Box>
          )}
        </CardContent>

        <CardActions>
          <Button
            variant="contained"
            color="primary"
            size="small"
            sx={{ borderRadius: 2 }}
            onClick={() => {
              setSelectedTaskId(task.TaskId);
              setOpen(true);
            }}
          >
            Update
          </Button>
        </CardActions>
      </Card>
    );
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "row", minHeight: "100vh" }}>
      <Box sx={{ flexGrow: 1, bgcolor: "#f5f5f5", padding: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 2,
          }}
        >
          <Typography variant="h4">Tasks</Typography>
        </Box>
        <ToastContainer />
        <Divider sx={{ marginBottom: 2 }} />

        {/* Show Loading State */}
        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
            <Typography>Loading Task...</Typography>
          </div>
        ) : tasks.length === 0 ? (
          <Typography>No tasks found</Typography>
        ) : (
          <Grid container spacing={2}>
            {tasks.map((task) => (
              <Grid item xs={12} sm={6} md={4} key={task.TaskId}>
                {renderTaskCard(task)}
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Task Update Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogContent>
          <Typography variant="h6">Update Progress</Typography>
          {/* Slider for selecting progress percentage */}
          <Typography>Progress: {progress}%</Typography>
          <Slider
            value={progress}
            onChange={(e, val) => setProgress(val)}
            min={0}
            max={100}
            step={1}
          />
          {/* Input for comments */}
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter comment"
            style={{ width: "100%", padding: "8px", marginTop: "10px" }}
          />
          {/* File upload input (not sent in API request) */}
          <input
            type="file"
            onChange={handleFileChange}
            style={{ width: "100%", marginTop: "10px" }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TaskUpdate;
