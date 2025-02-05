import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaSearch } from "react-icons/fa";
import { InputAdornment } from "@mui/material";
import { AiOutlineProject } from "react-icons/ai";
import { MdOutlineLowPriority } from "react-icons/md";
import { BsTextParagraph } from "react-icons/bs";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";
//for modal textfield
import { TextField, MenuItem } from "@mui/material";
import { Upload, message, Modal as AntdModal } from "antd";
import { InboxOutlined } from "@ant-design/icons";
//for daterangepicker
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css"; // Main CSS file
import "react-date-range/dist/theme/default.css"; // Theme CSS file
// Import locale data
import { enUS } from "date-fns/locale";
import { FaCalendarAlt } from "react-icons/fa";
//daterange
import dayjs from "dayjs";
import { ToastContainer, toast } from "react-toastify";


const Project = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  // const [companyMap, setCompanyMap] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [company, setCompany] = useState([]);
  //This is for File uploading
  const [fileList, setFileList] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const [errors, setErrors] = useState({}); //error show state
  const [filteredProject, setFilteredProjects] = useState([]); // For search functionality
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const [showDatePicker, setShowDatePicker] = useState(false); //open calender on click
  const [dateRange, setDateRange] = useState([
    //daterange
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);


  //set Data
  const [formData, setFormData] = useState({
    project_company_id: "",
    project_name: "",
    project_description: "",
    project_priority: "",
    project_duration: "",
    project_isstart: "",
    project_iscompleted: "",
    project_isactive: true, //by default set
    project_status: "pending", //by default set
    project_attach_file: "",
  });


  const [editMode, setEditMode] = useState(false); // Edit mode flag


  // Search filter function
  const handleSearchChange = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    const filtered = projects.filter((pro) => {
      return (
        pro.ProjectName.toLowerCase().includes(value) ||
        pro.CompanyName.toLowerCase().includes(value)
      );
    });
    setFilteredProjects(filtered);
  };


  // Fetch Company data from the API
  const fetchCompany = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/company"
      );
      const companyData = response.data.company.map((company) => ({
        CompanyId: company.company_id,
        CompanyName: company.company_name,
      }));
      console.log("company-->", companyData);
      setCompany(companyData);
    } catch (error) {
      console.error("Error fetching company data:", error);
      //   toast.error("Error fetching employee data.");
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchCompany();
  }, []);


  const handleSelect = (ranges) => {
    const selectedRange = ranges.selection;
    setDateRange([selectedRange]);


    // Create the taskDuration payload
    const taskDuration = {
      startDate: selectedRange.startDate.toISOString(), // Convert to ISO string
      endDate: selectedRange.endDate.toISOString(), // Convert to ISO string
    };


    console.log("Task Duration Payload:", taskDuration);
  };


  // Fetch Project data from the API
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const projectResponse = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/projects"
      );
      const companyResponse = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/company"
      );


      //using reduce fun it's work on reverse num in array
      const companyMap = companyResponse.data.company.reduce((map, company) => {
        map[company.company_id] = company.company_name;
        return map;
      }, {});


      const projectData = projectResponse.data.project.map((pro) => ({
        id: pro.project_id,
        company_id: pro.project_company_id,
        // CompanyName:"Unknown", // Map company ID to name
        CompanyName: companyMap[pro.project_company_id] || "Unknown",
        ProjectName: pro.project_name,
        ProjectDescription: pro.project_description,
        ProjectPriority: pro.project_priority,
        ProjectDuration: pro.project_duration,
        ProjectIsStart: pro.project_isstart,
        ProjectIsCompleted: pro.project_iscompleted,
        ProjectIsActive: pro.project_isactive,
        ProjectStatus: pro.project_status,
        ProjectAttachFile: pro.project_attach_file || "Unknown",
        project_isactive: true,
      }));
      setProjects(projectData);
      setFilteredProjects(projectData); // Initialize filtered data
    } catch (error) {
      console.error("Error fetching project or company data:", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchProjects();
  }, []);


  // Handle file selection
  const handleFileChange = (info) => {
    let files = info.fileList.map((file) => file.originFileObj || file);
    setFileList(files);
  };


  //Handle remove file
  const handleRemoveFile = (fileToRemove) => {
    setFileList((prevFiles) =>
      prevFiles.filter((file) => file !== fileToRemove)
    );
    if (previewImage === URL.createObjectURL(fileToRemove.originFileObj)) {
      setPreviewImage(""); // Clear preview if removed
    }
  };


  // Handle file preview
  const handlePreview = async (file) => {
    let previewUrl =
      file.url ||
      (file.originFileObj ? URL.createObjectURL(file.originFileObj) : null);


    if (previewUrl) {
      setPreviewImage(previewUrl);
      setPreviewVisible(true);
      setPreviewTitle(file.name || "File Preview");
    } else {
      console.error("Invalid file for preview:", file);
    }
  };


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };


  //open modal
  const openModal = (project = null) => {
    if (project) {
      setFormData(project);
      // setEditMode(true);
    } else {
      setFormData({
        project_company_id: "",
        project_name: "",
        project_description: "",
        project_priority: "",
        project_duration: "",
        project_isstart: "",
        project_iscompleted: "",
        project_isactive: true, //by default set
        project_status: "pending", //by default set
        project_attach_file: "",
      });
      setEditMode(false);
    }
    // Reset validation errors
    setErrors({});
    setIsModalOpen(true);
  };


  //close the modal
  const closeModal = () => {
    setIsModalOpen(false);
  };


  //date-range
  const handleDateRangeChange = (ranges) => {
    const { selection } = ranges;
    setDateRange([selection]);
    setFormData({
      ...formData,
      project_duration: `${dayjs(selection.startDate).format(
        "YYYY-MM-DD"
      )} - ${dayjs(selection.endDate).format("YYYY-MM-DD")}`, // Save as formatted date range
    });
    console.log("handleDateRangeChange->>", ranges); // Corrected to log ranges
    setShowDatePicker(false); // Hide the date picker after selecting a range
  };


  const toggleDatePicker = () => {
    setShowDatePicker(!showDatePicker); // Toggle date picker visibility
  };


  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("submit--->");


    //Validate the form
    const validateForm = () => {
      const newErrors = {};
      if (!formData.project_company_id) {
        newErrors.project_company_id = "Please Select Company.";
      }


      if (!formData.project_name) {
        newErrors.project_name = "Project name is required.";
      }


      if (!formData.project_duration) {
        newErrors.project_duration = "Duratation is required.";
      }


      if (!formData.project_priority) {
        newErrors.project_priority = "Please Select Priority.";
      }
      return newErrors;
    };


    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setErrors(errors); // Set errors in state for display
      return; // Stop the submission
    }


    // Check if the project name already exists under the selected company
    if (
      projects.some(
        (pro) =>
          pro.ProjectName.toLowerCase() ===
            formData.project_name.toLowerCase() &&
          pro.company_id === formData.project_company_id &&
          pro.id !== formData.project_id // Exclude the current project being edited
      )
    ) {
      toast.error("Project name already exists for the selected company!");
      return;
    }


    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/project/update/${formData.project_id}`
        : "https://aligndesk.dropyourbusiness.com/api/project/add";


      const method = editMode ? "put" : "post";
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData);
      });
      if (fileList.length > 0) {
        formDataToSend.append("project_attach_file", fileList[0]);
      }
      await axios({
        method,
        url,
        data: formData,
      });
      toast.success(
        editMode
          ? "Project updated successfully!"
          : "Project added successfully!"
      );


      fetchProjects(); // Refresh data
      closeModal();
      setErrors({}); // Clear errors after successful submission
    } catch (error) {
      console.error("Error submitting data:", error);
      toast.error("Failed to submit data. Please try again.");
    }
  };


  //edit
  const handleEdit = (pro) => {
    setFormData({
      project_id: pro.id,
      // project_company_id: pro.CompanyName || "",
      // CompanyName:"Unknown", // Map company ID to name
      project_company_id: pro.company_id || "",
      project_name: pro.ProjectName || "",
      project_description: pro.ProjectDescription || "",
      project_priority: pro.ProjectPriority || "",
      project_duration: pro.ProjectDuration || "",
      project_isstart: pro.ProjectIsStart || "",
      project_iscompleted: pro.ProjectIsCompleted || "",
      project_isactive: true,
      project_status: pro.ProjectStatus || "",
      project_attach_file: pro.ProjectAttachFile || "",
    });


    setEditMode(true); // Enable edit mode
    setIsModalOpen(true); // Open modal with pre-filled data
  };


  //delete
  const handleDelete = async (pro) => {
    const project_id = pro.id;
    if (!project_id) {
      toast.error("Invalid project ID. Please try again.");
      return;
    }
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );
    if (!confirmed) return;
    try {
      const response = await axios.delete(
        `https://aligndesk.dropyourbusiness.com/api/project/delete/${project_id}`
      );
      console.log("response", response);
      if (response.status === 200) {
        // Remove the deleted projects from the state
        toast.success("Project deleted successfully!");
        console.log("success delete");
        const updatedProjects = projects.filter(
          (item) => item.id !== project_id
        );
        setProjects(updatedProjects); //update the projects state after delete the projects
        setFilteredProjects(updatedProjects); //Ensure filtered list is also updated // Page Referace when delete data
      }
    } catch (error) {
      console.error("Error deleting Project:", error);
      toast.error("An error occurred while deleting the Project.");
    }
  };


  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    { Header: "Company", accessor: "CompanyName" }, // Display company name
    { Header: "Project", accessor: "ProjectName" },
    { Header: "Description", accessor: "ProjectDescription" },
    { Header: "Priority", accessor: "ProjectPriority" },
    { Header: "Duration", accessor: "ProjectDuration" },
    {
      Header: "Active",
      accessor: "ProjectIsActive",
      Cell: ({ value }) => (value ? "Active" : "Inactive"),
    },
    { Header: "Status", accessor: "ProjectStatus" },
    { Header: "File", accessor: "ProjectAttachFile" },
  ];


  return (
    <div className="project-page">
      <ToastContainer />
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
          <AiOutlineProject /> Project
        </h1>
        <button className="add-button" onClick={() => openModal()}>
          + Add
        </button>
      </div>


      {/* Search Bar */}
      <div className="search-bar" style={{ marginLeft: "15%", width: "20%" }}>
        <TextField
          label="Search"
          variant="outlined"
          value={searchTerm}
          onChange={handleSearchChange}
          // fullWidth
          style={{ height: "8vh" }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start" style={{ color: "black" }}>
                <FaSearch />
              </InputAdornment>
            ),
          }}
        />
      </div>


      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne
          columns={columns}
          data={filteredProject.slice().reverse()}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      )}


      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Project Form"
        className="add-employee-modal"
        shouldCloseOnOverlayClick={false} //other click on screen, never close form
        style={{
          content: {
            width: "620px",
          },
        }}
      >
        <h2>{editMode ? "Edit Project" : "Add Project"}</h2>


        <form className="project-form" onSubmit={handleSubmit}>
          <div className="form-container">
            {/* Row 1 */}
            <div className="form-row">
              <div className="form-field">
                {/* <label>Company Name</label> */}


                <TextField
                  select
                  label="Company"
                  name="project_company_id"
                  value={formData.project_company_id}
                  error={!!errors.project_company_id}
                  helperText={errors.project_company_id}
                  onChange={handleInputChange}
                  disabled={editMode} // Disable when editing
                  fullWidth
                  style={{ width: "190px" }}
                >
                  {/* <MenuItem value="">Select Company</MenuItem> */}
                  {company.map((companyData) => (
                    <MenuItem
                      key={companyData.CompanyId}
                      value={companyData.CompanyId}
                    >
                      {companyData.CompanyName}
                    </MenuItem>
                  ))}
                </TextField>
              </div>
              <div className="form-field">
                <TextField
                  label="Project Name"
                  name="project_name"
                  disabled={editMode} // Disable when editing
                  value={formData.project_name}
                  error={!!errors.project_name}
                  helperText={errors.project_name}
                  onChange={handleInputChange}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        style={{ color: "black" }}
                      >
                        <AiOutlineProject />
                      </InputAdornment>
                    ),
                  }}
                />
              </div>
            </div>


            {/* Row 2 */}
            <div className="form-row">
              <div className="form-field">
                {/* Input Field with Calendar Icon */}
                <TextField
                  label="Project Duration"
                  name="project_duration"
                  value={formData.project_duration}
                  error={!!errors.project_duration}
                  helperText={errors.project_duration}
                  onClick={toggleDatePicker} // Open date picker on click
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <FaCalendarAlt
                          onClick={toggleDatePicker}
                          style={{ cursor: "pointer" }}
                        />
                      </InputAdornment>
                    ),
                  }}
                  readOnly // Make the input field readonly
                />
              </div>


              {/* Conditional Rendering of DateRangePicker */}
              {showDatePicker && (
                <div style={{ position: "absolute", zIndex: 1000 }}>
                  <DateRangePicker
                    ranges={dateRange}
                    onChange={handleDateRangeChange}
                    locale={enUS}
                    moveRangeOnFirstSelection={false}
                  />
                </div>
              )}
              {/* <TextField
                  type="date"
                  label="Project Duration"
                  name="project_duration"
                  value={formData.project_duration}
                  error={!!errors.project_duration}
                  helperText={errors.project_duration}
                  onChange={handleInputChange}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                /> */}
            </div>


            {/* Row 3 */}
            <div className="form-row">
              <div className="form-field">
                <TextField
                  select
                  label="Project Priority"
                  name="project_priority"
                  value={formData.project_priority}
                  error={!!errors.project_priority}
                  helperText={errors.project_priority}
                  onChange={handleInputChange}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        style={{ color: "black" }}
                      >
                        <MdOutlineLowPriority />
                      </InputAdornment>
                    ),
                  }}
                >
                  <MenuItem value="">Select Priority</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="Low">Low</MenuItem>
                </TextField>
              </div>
            </div>
            <div className="form-field">
              <TextField
                label="Project Description"
                name="project_description"
                id="outlined-textarea"
                value={formData.project_description}
                onChange={handleInputChange}
                fullWidth
                multiline
                rows={1} // You can adjust the number of rows as needed
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <BsTextParagraph />
                    </InputAdornment>
                  ),
                }}
              />
            </div>


            {/* Row 4 */}
            <div className="form-row">
              <Upload.Dragger
                name="project_attach_file"
                fileList={fileList.map((file, index) => ({
                  uid: file.uid || index.toString(),
                  name: file.name,
                  status: "done",
                  url: file.originFileObj
                    ? URL.createObjectURL(file.originFileObj)
                    : null,
                }))}
                onPreview={handlePreview}
                beforeUpload={(file) => {
                  setFileList((prevFiles) => [...prevFiles, file]);
                  return false; // Prevent automatic upload
                }}
                onChange={handleFileChange}
                multiple={true} //Allows multiple file selection
              >
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <p className="ant-upload-text">Click or drag file to upload</p>
              </Upload.Dragger>
            </div>
            <AntdModal
              visible={previewVisible}
              title={previewTitle}
              footer={null}
              onCancel={() => setPreviewVisible(false)}
            >
              <img alt="Preview" style={{ width: "100%" }} src={previewImage} />
            </AntdModal>
            {/* Actions */}
            <div className="form-actions">
              <button variant="contained" color="primary" type="submit">
                {editMode ? "Save Changes" : "Add"}
              </button>
              <button
                variant="outlined"
                onClick={closeModal}
                className="close-button"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Project;





