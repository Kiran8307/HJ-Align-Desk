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
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(20);
  const [comment, setComment] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [subtask, setSubTasks] = useState([]);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [descriptionDialogOpen, setDescriptionDialogOpen] = useState(false);
  const [selectedDescription, setSelectedDescription] = useState("");

  const userData = JSON.parse(localStorage.getItem("user"));
  const userId = userData?.id;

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

  const fetchSubTasks = async (TaskId) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/subtasks/projecttask/${TaskId}`
      );

      if (response.status === 200) {
        // If tasks are found, update the subtask list
        const subTaskData = response.data.subtasks.map((t) => ({
          TUM_Id: t.task_update_id,
          TUM_PTM_Id: t.task_ptm_id,
          TUM_UpdatedBy: t.task_Updateby,
          TUM_Progress: t.task_progress,
          TUM_Comment: t.task_comment,
          TUM_IsActive: t.task_isactive,
          TUM_Attach_File: t.task_attach_file,
        }));
        setSubTasks(subTaskData);
      } else if (
        response.status === 404 &&
        response.data.message === "No tasks found for the given employee."
      ) {
        console.log("No sub-tasks found. Adding a new task...");
        await handleAddSubTask(TaskId);
      }
    } catch (error) {
      console.error("Error fetching subtasks:", error);
    }
    setLoading(false);
  };

  const handleAddSubTask = async (TaskId) => {
    const payload = {
      task_ptm_id: TaskId,
      task_Updateby: userId,
      task_progress: "0", // Start progress at 0
      task_comment: "New subtask created",
      task_isactive: true,
      task_attach_file: "",
    };

    try {
      const response = await axios.post(
        "https://aligndesk.dropyourbusiness.com/api/subtask/add",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        toast.success("New subtask created successfully!");
        fetchSubTasks(TaskId); // Fetch again to update state
      } else {
        toast.error("Failed to create subtask.");
      }
    } catch (error) {
      console.error("Error creating subtask:", error);
      toast.error("Error creating subtask.");
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Handle Submit Button Click
  const handleSubmit = async () => {
    if (!selectedTaskId) {
      toast.error("No task selected!");
      return;
    }

    const payload = {
      task_ptm_id: selectedTaskId,
      task_Updateby: userId,
      task_progress: progress.toString(),
      task_comment: comment,
      task_isactive: true,
      task_attach_file: "",
    };

    try {
      if (subtask.length > 0) {
        // Update the existing subtask
        const updateResponse = await axios.put(
          `https://aligndesk.dropyourbusiness.com/api/subtask/update/${subtask[0].TUM_Id}`,
          payload,
          { headers: { "Content-Type": "application/json" } }
        );

        if (updateResponse.status === 200) {
          toast.success("Task updated successfully!");
          fetchTasks();
          setOpen(false);
        } else {
          toast.error("Failed to update task.");
        }
      } else {
        // If no subtasks exist, create a new one
        const addResponse = await axios.post(
          "https://aligndesk.dropyourbusiness.com/api/subtask/add",
          payload,
          { headers: { "Content-Type": "application/json" } }
        );

        if (addResponse.status === 201 || addResponse.status === 200) {
          toast.success("New subtask created successfully!");
          fetchTasks();
          setOpen(false);
        } else {
          toast.error("Failed to create subtask.");
        }
      }
    } catch (error) {
      console.error("Error submitting task:", error);
      toast.error("Error submitting task.");
    }
  };

  // Open description dialog
  const handleSeeMore = (fullDescription) => {
    setSelectedDescription(fullDescription);
    setDescriptionDialogOpen(true);
  };

  // Open dialog & fetch subtasks
  const handleViewSubTasks = (taskId) => {
    setSelectedTaskId(taskId);
    setOpen(true);
    fetchSubTasks(taskId);
  };

  // Render Task Card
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

          <Typography
            variant="body2"
            className={`status-text status-${
              task.TaskStatus?.toLowerCase() || "default"
            }`}
          >
            Status: {task.TaskStatus}
          </Typography>
        </CardContent>

        <CardActions>
          <Button
            variant="contained"
            color="primary"
            size="small"
            sx={{ borderRadius: 2 }}
            onClick={() => handleViewSubTasks(task.TaskId)}
          >
            View
          </Button>
        </CardActions>
      </Card>
    );
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "#f5f5f5", padding: 3 }}>
      <Typography variant="h4">Tasks</Typography>
      <ToastContainer />
      <Divider sx={{ marginBottom: 2 }} />

      {loading ? (
        <Typography>Loading Task...</Typography>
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

      {/* Dialog for Updating Progress */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogContent>
          <Typography variant="h6">Update Progress</Typography>

          {/* Subtasks Section */}
          {subtask.length > 0 && (
            <Box>
              <Typography variant="subtitle1">Previous Updates:</Typography>
              {subtask.map((st) => (
                <Box
                  key={st.TUM_Id}
                  sx={{
                    marginBottom: "10px",
                    padding: "5px",
                    border: "1px solid #ccc",
                  }}
                >
                  <Typography>Progress: {st.TUM_Progress}%</Typography>
                  <Typography>Comment: {st.TUM_Comment}</Typography>
                </Box>
              ))}
            </Box>
          )}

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
          />
          <input type="file" onChange={handleFileChange} />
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
