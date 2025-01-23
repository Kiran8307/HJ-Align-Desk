// // Handle Date Range Picker Changes
// const handleDateRangeChange = (ranges) => {
//   const { selection } = ranges;
//   setDateRange([selection]);

//   // Update `project_task_duration` in `formData`
//   setFormData({
//     ...formData,
//     project_task_duration: `${selection.startDate.toISOString()} - ${selection.endDate.toISOString()}`, // Save as ISO date range string
//   });
// };

// // Handle Form Submission
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   // Validate the form
//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.project_task_title) {
//       newErrors.project_task_title = "Task Title is required.";
//     }
//     if (!formData.project_task_assignto) {
//       newErrors.project_task_assignto = "Employee Name is required.";
//     }
//     if (!formData.project_task_priority) {
//       newErrors.project_task_priority = "Priority is required.";
//     }
//     if (!formData.project_task_duration) {
//       newErrors.project_task_duration = "Task Duration is required.";
//     }
//     if (!formData.project_task_project_id) {
//       newErrors.project_task_project_id = "Project Name is required.";
//     }
//     return newErrors;
//   };

//   const errors = validateForm();
//   if (Object.keys(errors).length > 0) {
//     setErrors(errors);
//     return;
//   }

//   try {
//     const url = editMode
//       ? `https://aligndesk.dropyourbusiness.com/api/task/edit/${formData.project_task_id}`
//       : "https://aligndesk.dropyourbusiness.com/api/task/add";

//     const method = editMode ? "put" : "post";

//     // Send API request
//     await axios({
//       method,
//       url,
//       data: formData,
//     });

//     fetchTasks(); // Refresh task list
//     closeModal();
//     // setErrors({});
//   } catch (error) {
//     console.error("Error submitting task data:", error);
//   }
// };
