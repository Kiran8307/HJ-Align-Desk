import React, { useEffect, useState, useRef } from "react";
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
  IconButton,
  TextField,
} from "@mui/material";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "../style/cards.css";
import { AttachFile } from "@mui/icons-material";
import { BsListCheck } from "react-icons/bs";

const TaskUpdate = () => {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(20);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [subtask, setSubTasks] = useState([]);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [descriptionDialogOpen, setDescriptionDialogOpen] = useState(false);
  const [selectedDescription, setSelectedDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null); // Reference for file input

  const userData = JSON.parse(localStorage.getItem("user"));
  const userId = userData?.id;
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/task/employee/${userId}`
      );

      const tasks = response.data.task;
      const taskData = tasks.map((t) => ({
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
        response.data.message === "No Subtasks found for the given employee."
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
      task_comment: "",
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
  const handleViewSubTasks = async (taskId) => {
    setSelectedTaskId(taskId);
    setOpen(true);
    setLoading(true);

    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/subtasks/projecttask/${taskId}`
      );

      if (response.status === 200 && response.data.subtasks.length > 0) {
        // Get the last updated entry (latest)
        const latestUpdate =
          response.data.subtasks[response.data.subtasks.length - 1];

        setSubTasks([
          {
            TUM_Id: latestUpdate.task_update_id,
            TUM_PTM_Id: latestUpdate.task_ptm_id,
            TUM_UpdatedBy: latestUpdate.task_Updateby,
            TUM_Progress: latestUpdate.task_progress,
            TUM_Comment: latestUpdate.task_comment,
            TUM_IsActive: latestUpdate.task_isactive,
            TUM_Attach_File: latestUpdate.task_attach_file,
            TUM_UpdateDate: latestUpdate.updated_at || "N/A", // Add date if available
          },
        ]);
      } else {
        setSubTasks([]); // If no update exists, set empty
      }
    } catch (error) {
      console.error("Error fetching subtasks:", error);
      // toast.error("Error fetching task updates.");
    }

    setLoading(false);
  };

  // Handle File Upload
  const handleFileUpload = async (event, TUM_Id) => {
    const file = event.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setSelectedTaskId(TUM_Id);

    const formData = new FormData();
    formData.append("task_update_id", TUM_Id);
    // formData.append("task_ptm_id", taskId);
    formData.append("task_Updateby", userId);
    formData.append("task_progress", progress.toString());
    formData.append("task_comment", comment);
    formData.append("task_isactive", true);
    formData.append("task_attach_file", file);

    try {
      const response = await axios.post(
        `https://aligndesk.dropyourbusiness.com/api/subtask/add-attachment/${TUM_Id}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("File uploaded successfully!");
        fetchTasks();
      } else {
        toast.error("Failed to upload file.");
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("Error uploading file.");
    }
  };
  // Function to handle status update
  // Function to handle status update
  const handleStatusChange = async (taskId, newStatus) => {
    console.log("status-->", newStatus);
    
    if (!newStatus) {
      toast.error("Invalid status update");
      return;
    }
  
    try {
      const response = await axios.put(
        `https://aligndesk.dropyourbusiness.com/api/task/${taskId}/status`,
        { project_task_status: newStatus },
        { headers: { "Content-Type": "application/json" } }
      );
  
      if (response.status === 200) {
        toast.success("Task status updated successfully!");
        fetchTasks(); // Refresh task list after update
      } else {
        toast.error("Failed to update task status.");
      }
    } catch (error) {
      console.error("Error updating task status:", error);
      toast.error("Error updating task status.");
    }
  };
  
  // Updated Task Card with Status Update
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
          <Typography variant="subtitle2" color="textSecondary">
          Priority:
          <Box
            className={`priority-badge priority-${
              task.Priority?.toLowerCase() || "default"
            }`}
            >
             {task.Priority}
          </Box>
            </Typography>
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Description: {task.TaskDescription || "No description available"}
          </Typography>


          {/* Check if the description exists before calling .split() */}
          {task.TaskDescription &&
            task.TaskDescription.split(" ").length > 10 && (
              <Button
                size="small"
                onClick={() => handleSeeMore(task.TaskDescription)}
              >
                See More
              </Button>
            )}
          <Typography variant="body2" color="textSecondary">
            Duration: {task.TaskDuration}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Status:  
          <select
              value={task?.TaskStatus || ""}
              onChange={(e) => handleStatusChange(task.TaskId, e.target.value)}
              // style={{ marginLeft: "8px", minWidth: "120px", padding: "4px" }}
              >
              <option value="pending">Pending</option>
              <option value="on hold">On Hold</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
              </Typography> 
          {task.TaskFile && (
            <button
              className="open-file-btn"
              onClick={() => window.open(task.TaskFile, "_blank")}
            >
              Open File
            </button>
          )}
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
           {/* File Upload Section */}
           <Box sx={{ display: "flex", alignItems: "center" }}>
            <Typography variant="body2">
              <label>Upload File:</label>
            </Typography>
            <IconButton component="label">
              <AttachFile />
              <input
                type="file"
                hidden
                ref={fileInputRef}
                onChange={(event) => handleFileUpload(event, subtask[0].TUM_Id)}
              />
            </IconButton>
          </Box>
        </CardActions>
      </Card>
    );
  };

  return (
    <div>
      <Box sx={{ flexGrow: 1, padding: 3 }}>
        <Typography variant="h6" style={{ textAlign: "left" }}>
          <BsListCheck /> Task
        </Typography>
        <ToastContainer />
        <Divider sx={{ marginBottom: 2 }} />

        {loading ? (
          <Typography>Loading Task...</Typography>
        ) : tasks.length === 0 ? (
          <Typography>No tasks found</Typography>
        ) : (
          <Grid container spacing={2}>
            {tasks.map((task) => (
              <Grid item xs={10} sm={6} md={4} key={task.TaskId}>
                {renderTaskCard(task)}
              </Grid>
            ))}
          </Grid>
        )}

        {/* Dialog for Updating Progress */}
        <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogContent>
            <Typography variant="h6">Update Progress</Typography>
            <Slider
              value={progress}
              onChange={(e, val) => setProgress(val)}
              min={0}
              max={100}
              step={10}
              valueLabelDisplay="auto"
            />
            <Typography>Progress: {progress}%</Typography>

            <br />
            <TextField
              label="Task Comment"
              // name="project_task_title"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              // disabled={editMode} //Disable when editing
              fullWidth
              // InputProps={{
              //   startAdornment: (
              //     <InputAdornment
              //       position="start"
              //       style={{ color: "black" }}
              //     >
              //       <BiTask />
              //     </InputAdornment>
              //   ),
              // }}
            />

            {/* <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter comment"
          /> */}
            <br />
            {/* Subtasks Section */}
            {/* Subtasks Section - Display only the latest update */}
            {subtask.length > 0 && (
              <Box>
                <Typography variant="subtitle1">Latest Update:</Typography>
                <Box
                  sx={{
                    marginBottom: "10px",
                    padding: "10px",
                    border: "1px solid #ccc",
                    borderRadius: "5px",
                    background: "#f9f9f9",
                  }}
                >
                  <Typography variant="body2">
                    <strong>Progress:</strong> {subtask[0].TUM_Progress}%
                  </Typography>
                  <Typography variant="body2">
                    <strong>Comment:</strong> {subtask[0].TUM_Comment}
                  </Typography>
                  {/* <Typography variant="body2">
                  <strong>Updated On:</strong> {subtask[0].TUM_UpdateDate}
                </Typography> */}

                  {/* Show the attached file if available */}
                  {subtask[0].TUM_Attach_File && (
                    <Typography variant="body2">
                      <a
                        href={subtask[0].TUM_Attach_File}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "none", color: "black" }}
                      >
                        View Attached File
                      </a>
                    </Typography>
                  )}
                </Box>
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit}>Submit</Button>
          </DialogActions>
        </Dialog>
        {/* Dialog for Full Description */}
        <Dialog
          open={descriptionDialogOpen}
          onClose={() => setDescriptionDialogOpen(false)}
        >
          <DialogContent>
            <Typography variant="h6">Task Description</Typography>
            <Typography variant="body2">{selectedDescription}</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDescriptionDialogOpen(false)}>
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </div>
  );  
};

export default TaskUpdate;
