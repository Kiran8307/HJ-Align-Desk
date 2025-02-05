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


const TaskUpdate = () => {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(50);
  const [comment, setComment] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]); // Stores API data


  const userData = JSON.parse(localStorage.getItem("user"));
  const userId = userData?.id; // Ensure userData is not null


  // Fetch Tasks API
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/task/employee/${userId}`
      );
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


  useEffect(() => {
    fetchTasks();
  }, []);


  // Handle File Upload
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };


  // Handle Submit Button Click
  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("progress", progress);
    formData.append("comment", comment);
    if (file) {
      formData.append("file", file);
    }


    try {
      const response = await fetch("https://aligndesk.dropyourbusiness.com/api/subtask/add", {
        method: "POST",
        body: formData,
      });
      if (response.ok) {
        alert("Data submitted successfully");
      } else {
        alert("Failed to submit data");
      }
    } catch (error) {
      alert("Error submitting data");
    }
    setOpen(false);
  };


  // Render Task Card
  const renderTaskCard = (task) => (
    <Card key={task.TaskId} elevation={6} sx={{ margin: 1, borderRadius: 2 }}>
      <CardContent>
        <Typography variant="h6">{task.TaskTitle}</Typography>
        <Typography variant="body2" color="textSecondary">
          Project : {task.ProjectId}
        </Typography>
        <Typography variant="subtitle2" color="textSecondary">
          Assigned By: {task.TaskAssignBy}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Priority : {task.Priority}
        </Typography>
        <Typography variant="body2">
          Description : {task.TaskDescription}</Typography>
        <Typography variant="body2" color="textSecondary">
          Duration: {task.TaskDuration}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Status: {task.TaskStatus}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          variant="contained"
          color="primary"
          size="small"
          onClick={() => setOpen(true)}
        >
          Update
        </Button>
      </CardActions>
    </Card>
  );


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


        <Divider sx={{ marginBottom: 2 }} />


        {/* Show Loading State */}
        {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <Typography>Loading Task...</Typography>
        </div>
      ): tasks.length === 0 ? (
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


      {/* Dialog for Updating Progress */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogContent>
          <Typography variant="h6">Update Progress</Typography>
          <Slider
            value={progress}
            onChange={(e, val) => setProgress(val)}
            min={0}
            max={100}
            step={1}
          />
          <Typography>Progress: {progress}%</Typography>
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter comment"
            style={{ width: "100%", padding: "8px", marginTop: "10px" }}
          />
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






