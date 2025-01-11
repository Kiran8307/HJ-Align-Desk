import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/modal.css";
import "./../style/common.css";
import { Multiselect } from "multiselect-react-dropdown";
// import 'multiselect-react-dropdown/style.css';
//for modal textfield
import {
  TextField,
  MenuItem,
  Button,
  ListItemText,
  InputLabel,
  FormControl,
} from "@mui/material";
import { Upload, message, Modal as AntdModal } from "antd";
import { InboxOutlined } from "@ant-design/icons";

const Project = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companyMap, setCompanyMap] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [company, setCompany] = useState([]);
  //This is for File uploading
  const [fileList, setFileList] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");

  //set Data
  const [formData, setFormData] = useState({
    project_company_id: [],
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
        CompanyName: companyMap[pro.project_company_id] || "Unknown", // Map company ID to name
        ProjectName: pro.project_name,
        ProjectDescription: pro.project_description,
        ProjectPriority: pro.project_priority,
        ProjectDuration: pro.project_duration,
        ProjectIsStart: pro.project_isstart,
        ProjectIsCompleted: pro.project_iscompleted,
        ProjectIsActive: pro.project_isactive,
        ProjectStatus: pro.project_status,
        ProjectAttachFile: pro.project_attach_file || "Unknown",
      }));

      setProjects(projectData);
    } catch (error) {
      console.error("Error fetching project or company data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleMultiselectChange = (selectedList) => {
    setFormData({
      ...formData,
      project_company_id: selectedList.map((item) => item.CompanyId),
    });
  };

  //for file uploading
  const handleFileChange = (info) => {
    const file = info.file.originFileObj || info.file; // Use raw file object if available
    if (file && file instanceof Blob) {
      setFileList([file]); // Update file list
      setPreviewImage(URL.createObjectURL(file)); // Generate preview URL
    } else {
      message.error("Invalid file type. Please upload a valid image file.");
    }
  };
  //for file uploading
  const handlePreview = async (file) => {
    setPreviewImage(file.thumbUrl || file.url);
    setPreviewVisible(true);
    setPreviewTitle(
      file.name || file.url.substring(file.url.lastIndexOf("/") + 1)
    );
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "project_company_id") {
      // If value is already in the array, remove it (uncheck)
      setFormData({
        ...formData,
        [name]: formData.project_company_id.includes(value)
          ? formData.project_company_id.filter((id) => id !== value)
          : [...formData.project_company_id, value], // Otherwise, add it to the array (check)
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  //open modal
  const openModal = (project = null) => {
    if (project) {
      setFormData(project);
      // setEditMode(true);
    } else {
      setFormData({
        project_company_id: [],
        project_name: "",
        project_description: "",
        project_priority: "",
        project_duration: "",   
        project_isstart: "",
        project_iscompleted: null,
        project_isactive: true,
        project_status: "Pending",
        project_iscompleted: "",
        project_isactive: true, //by default set
        project_status: "pending", //by default set
        project_attach_file: "",
      });
      setEditMode(false);
    }
    setIsModalOpen(true);
  };

  //close the modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editMode
        ? `https://aligndesk.dropyourbusiness.com/api/project/update/${formData.project_id}`
        : "https://aligndesk.dropyourbusiness.com/api/project/add";

      const method = editMode ? "put" : "post";
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });
      if (fileList.length > 0) {
        formDataToSend.append("project_attach_file", fileList[0]);
      }
      await axios({
        method,
        url,
        data: formData,
      });

      fetchProjects(); // Refresh data
      closeModal();
    } catch (error) {
      console.error("Error submitting data:", error);
    }
  };

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    // { Header: "Project Id", accessor: "id" },
    { Header: "Company Name", accessor: "CompanyName" },
    { Header: "Project Name", accessor: "ProjectName"    },
    { Header: "Project Description", accessor: "ProjectDescription" },
    { Header: "Project Priority", accessor: "ProjectPriority" },
    { Header: "Project Duration", accessor: "ProjectDuration" },
    { Header: "Project IsStart", accessor: "ProjectIsStart" },
    { Header: "Project IsCompleted", accessor: "ProjectIsCompleted" },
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
          <FaUserTie /> Project
        </h1>
        <button className="add-button" onClick={() => openModal()}>
          + Add
        </button>
      </div>

      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={projects.slice().reverse()} />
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
                <Multiselect
                  options={company} // Options for the dropdown
                  selectedValues={company.filter((item) =>
                    formData.project_company_id.includes(item.CompanyId)
                  )} // The selected values based on the `project_company_id` array
                  displayValue="CompanyName" // Value to display in the dropdown
                  onSelect={handleMultiselectChange} // When the user selects an item
                  onRemove={handleMultiselectChange} // When the user removes an item
                  showCheckbox={true} // Show checkboxes
                  placeholder="Select Company"
                  avoidHighlightFirstOption={true}
                />
              </div>
              <div className="form-field">
                <TextField
                  label="Project Name"
                  name="project_name"
                  value={formData.project_name}
                  onChange={handleInputChange}
                  fullWidth
                />
              </div>
            </div>

              <label>
                Project Description:
                <textarea style={{height:"80px"}}  name="project_description"
                  value={formData.project_description}
                  onChange={handleInputChange}>
                  </textarea> 
              </label>

              <label>
                Project Priority:
                <select
                  name="project_priority"
                  value={formData.project_priority}
                  onChange={handleInputChange}
                >
                  <option value="">Select Priority</option>
                  <option value="Heigh">Heigh</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                </select>
              </label>

       
                Project Duration:
                <input
                  type="date"
                  label="Project Duration"
                  name="project_duration"
                  value={formData.project_duration}
                  onChange={handleInputChange}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
              </div>
              <div className="form-field">
                <TextField
                  type="date"
                  label="Start Date"
                  name="project_isstart"
                  value={formData.project_isstart}
                  onChange={handleInputChange}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
              

              {/* <label>
                Project Completed Date:
                <input
                  type="date"
                  name="project_iscompleted"
                  value={formData.project_iscompleted}
                  onChange={handleInputChange}
                />
              </label> */}

              {/* <label>
                Project IsActive:
                <input
                  type="type"
                  name="project_isactive"
                  value={formData.project_isactive}
                  onChange={handleInputChange}
                />
              </label> */}

              {/* <label>
                Project Status:
                <select
                  name="project_status"
                  value={formData.project_status}
                  onChange={handleInputChange}
                >
                  <option value="">Select Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Hold">Hold</option>
                  <option value="Progressing">Progressing</option>
                </select>
              </label> */}
              <label>
                Attach File:
                <input
                  type="file"
                  name="project_attach_file"
                  value={formData.project_attach_file}
                  onChange={handleInputChange}
                />
              </label>
            </div>

            {/* Row 3 */}
            <div className="form-row">
              <div className="form-field">
                <TextField
                  select
                  label="Project Priority"
                  name="project_priority"
                  value={formData.project_priority}
                  onChange={handleInputChange}
                  fullWidth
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
              />
            </div>

            {/* Row 4 */}
            <div className="form-field">
              <Upload.Dragger
                name="project_attach_file"
                value="project_attach_file"
                fileList={fileList.map((file) => ({
                  uid: file.uid || file.name,
                  name: file.name,
                  status: "done",
                  url: previewImage, // Set URL for preview
                }))}
                onPreview={handlePreview}
                beforeUpload={(file) => {
                  if (file instanceof Blob) {
                    setFileList([file]); // Update state with the selected file
                    setPreviewImage(URL.createObjectURL(file)); // Generate preview URL
                  } else {
                    message.error(
                      "Invalid file type. Please upload a valid image file."
                    );
                  }
                  return false; // Prevent auto-upload
                }}
                onChange={handleFileChange}
                multiple={false}
              >
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <p className="ant-upload-text">Click or drag file to upload</p>
              </Upload.Dragger>
            </div>

            {/* Actions */}
            <div className="form-actions">
              <Button variant="contained" color="primary" type="submit">
                {editMode ? "Save Changes" : "Add"}
              </Button>
              <Button
                variant="outlined"
                onClick={closeModal}
                className="close-button"
              >
                Cancel
              </Button>
            </div>
            <AntdModal
              visible={previewVisible}
              title={previewTitle}
              footer={null}
              onCancel={() => setPreviewVisible(false)}
            >
              <img alt="Preview" style={{ width: "100%" }} src={previewImage} />
            </AntdModal>

          
        </form>
      </Modal>
    </div>
  );
};

export default Project;
