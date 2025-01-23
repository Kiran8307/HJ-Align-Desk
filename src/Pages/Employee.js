import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie, FaUser, FaAddressCard,FaCity  } from "react-icons/fa";
// import { MdEmail } from "react-icons/md";
// import { TbMapPinCode } from "react-icons/tb";
// import {   FaAddressCard } from "react-icons/fa";
import { MdEmail, MdBadge } from "react-icons/md";
import { TbMapPinCode } from "react-icons/tb";
import { RiLockPasswordFill } from "react-icons/ri";
import { SlOrganization } from "react-icons/sl";
import { FaMobileRetro } from "react-icons/fa6";
import { InputAdornment } from "@mui/material";
import { GiWorld } from "react-icons/gi";
import { FaTreeCity } from "react-icons/fa6";
import Modal from "react-modal";
import "./../style/common.css";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import { HomeIcon } from "@mui/icons-material";
import {
  TextField,
  Select,
  MenuItem,
  Button,
  Radio,
  RadioGroup,
  FormHelperText,
} from "@mui/material";

// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [country, setCountry] = useState([]);
  const [state, setState] = useState([]);
  const [city, setCity] = useState([]);
  const [department, setDepartment] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({}); //error show state
  //set Data
  const [formData, setFormData] = useState({
    employee_dept_id: "",
    employee_country: "",
    employee_state: "",
    employee_city: "",
    employee_first_name: "",
    employee_middle_name: "",
    employee_last_name: "",
    employee_email: "",
    employee_password: "",
    employee_islastlogin: "",
    employee_address: "",
    employee_pincode: "",
    employee_gender: "",
    employee_contact: "",
    employee_dateofjoin: "",
    employee_dateofleave: "",
    employee_isactive: false,
    employee_profile: "",
    employee_attachfile: "",
    employee_role: "E",
    employee_type: "",
  });

  // Fetch Department data from the API
  const fetchDepartment = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/dept"
      );
      const deptData = response.data.department.map((dept) => ({
        DepartmentId: dept.department_id,
        DepartmentName: dept.department_name,
        DepartmentIsActive: dept.department_isactive,
      }));
      console.log("department-->", deptData.DepartmentName);
      setDepartment(deptData);
    } catch (error) {
      console.error("Error fetching department data:", error);
      //   toast.error("Error fetching employee data.");
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchDepartment();
  }, []);

  // Fetch country data from the API
  const fetchCountry = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/countries"
      );
      const countryData = response.data.data.map((country) => ({
        CountryId: country.id,
        CountryName: country.name,
      }));
      console.log("countryData-->", country);
      setCountry(countryData);
    } catch (error) {
      console.error("Error fetching country data:", error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchCountry();
  }, []);

  // Fetch State data from the API
  const fetchState = async (countryId) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/states/${countryId}`
      );
      const stateData = response.data.data.map((data) => ({
        StateId: data.id,
        StateName: data.name,
      }));
      console.log("state-->", stateData.StateName);
      setState(stateData);
    } catch (error) {
      console.error("Error fetching state data:", error);
      //   toast.error("Error fetching employee data.");
    }
    setLoading(false);
  };
  useEffect(() => {
    if (formData.employee_state) {
      fetchCity(formData.employee_state); // Fetch cities when a state is selected
    }
  }, [formData.employee_state]);

  // Fetch City data from the API
  const fetchCity = async (stateId) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/cities/${stateId}`
      );
      const cityData = response.data.data.map((data) => ({
        CityId: data.id,
        CityName: data.name,
      }));
      console.log("city-->", cityData.CityName);
      setCity(cityData);
    } catch (error) {
      console.error("Error fetching state data:", error);
      //   toast.error("Error fetching employee data.");
    }
    setLoading(false);
  };
  useEffect(() => {
    if (formData.employee_country) {
      fetchState(formData.employee_country); // Fetch states when a country is selected
    }
  }, [formData.employee_country]);

  const [imageUrl, setImageUrl] = useState(null); // State to store the selected image URL
  const [editMode, setEditMode] = useState(false); //Edit mode flag

  // Handle file input change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a URL for the uploaded image file
      const newImageUrl = URL.createObjectURL(file);
      console.log("newImageUrl-->", newImageUrl);
      // const showImage = URL.revokeObjectURL(file);
      // console.log("showImage-->",showImage)

      setImageUrl(newImageUrl);
    }
  };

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
          DeptName: emp.department?.department_name || "N/A", // Extract department name
          Country: emp.employee_country,
          State: emp.employee_state,
          City: emp.employee_city,
          FirstName: emp.employee_first_name,
          MiddleName: emp.employee_middle_name,
          LastName: emp.employee_last_name,
          Email: emp.employee_email,
          IsLastLogin: emp.employee_islastlogin,
          Address: emp.employee_address,
          Pincode: emp.employee_pincode,
          DateofJoin: emp.employee_dateofjoin,
          DateofLeave: emp.employee_dateofleave,
          IsActive: emp.employee_isactive,
          Gender: emp.employee_gender,
          Contact: emp.employee_contact,
          Profile: emp.employee_profile,
          File: emp.employee_attachfile,
          Role: emp.employee_role,
          EmpType: emp.employee_type,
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // validateField(name, value);
  };

  const openModal = (employee = null) => {
    if (employee) {
      setFormData(employee);
      // setEditMode(true);
    } else {
      setFormData({
        employee_first_name: "",
        employee_middle_name: "",
        employee_last_name: "",
        employee_email: "",
        employee_password: "",
        employee_contact: "",
        employee_address: "",
        employee_pincode: "",
        employee_gender: "",
        employee_country: "",
        employee_state: "",
        employee_city: "",
        employee_dept_id: "",
        employee_islastlogin: "",
        employee_dateofjoin: "",
        employee_dateofleave: "",
        employee_isactive: true,
        employee_profile: "",
        employee_attachfile: "",
        employee_role: "E",
        employee_type: "",
        Employee_id: "",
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

  // const validateField = (name, value) => {
  //   let error = "";
  //   switch (name) {
  //     case "employee_first_name":
  //       if (!value) error = "First name is required.";
  //       break;
  //     case "employee_last_name":
  //       if (!value) error = "Last name is required.";
  //       break;
  //     case "employee_email":
  //       if (!value) error = "Email is required.";
  //       else if (!/\S+@\S+\.\S+/.test(value))
  //         error = "Please enter a valid email address.";
  //       break;
  //     case "employee_password":
  //       if (!value) error = "Password is required.";
  //       else if (value.length < 6)
  //         error = "Password must be at least 6 characters.";
  //       break;
  //     case "employee_contact":
  //       if (!value) error = "Contact number is required.";
  //       else if (!/^\d{10}$/.test(value))
  //         error = "Contact number must be 10 digits.";
  //       break;
  //     case "employee_pincode":
  //       if (!value) error = "Pincode is required.";
  //       else if (!/^\d{6}$/.test(value))
  //         error = "Pincode must be 6 digits.";
  //       break;
  //     default:
  //       break;
  //   }
  //   setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
  // };

  // const validateForm = () => {
  //   const newErrors = {};
  //   Object.keys(formData).forEach((key) => {
  //     validateField(key, formData[key]);
  //     if (!formData[key]) {
  //       newErrors[key] = `${key.replace("employee_", "")} is required.`;
  //     }
  //   });
  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0;
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate the form
    const validateForm = () => {
      // const employee_confirm_password="";
      const newErrors = {};
      if (!formData.employee_first_name) {
        newErrors.employee_first_name = "First name is required.";
      }

      if (!formData.employee_last_name) {
        newErrors.employee_last_name = "Last name is required.";
      }

      if (!formData.employee_middle_name) {
        newErrors.employee_middle_name = "Middle name is required.";
      }
   
      if (!formData.employee_email) {
        newErrors.employee_email = "Email is required.";
      } else if (!/\S+@\S+\.\S+/.test(formData.employee_email)) {
        newErrors.employee_email = "Please enter a valid email address.";
      }

      if (!formData.employee_password) {
        newErrors.employee_password = "Password is required.";
      } else if (formData.employee_password.length < 6) {
        newErrors.employee_password = "Password must be at least 6 characters.";
      }
      if(!formData.employee_confirm_password) {
        newErrors.employee_confirm_password = "Confirm Password is required.";
      }else if(formData.employee_confirm_password !== formData.employee_password){
        newErrors.employee_confirm_password="Confirm Password must be same as Password";
      }

      if (!formData.employee_confirm_password) {
        newErrors.employee_confirm_password = "Confirm Password is required.";
      } else if (
        formData.employee_confirm_password !== formData.employee_password
      ) {
        newErrors.employee_confirm_password =
          "Confirm Password must be same as Password";
      }

      if (!formData.employee_confirm_password) {
        newErrors.employee_confirm_password = "Confirm Password is required.";
      } else if (
        formData.employee_confirm_password !== formData.employee_password
      ) {
        newErrors.employee_confirm_password =
          "Confirm Password must be same as Password";
      }

      if (!formData.employee_contact) {
        newErrors.employee_contact = "Contact number is required.";
      } else if (!/^\d{10}$/.test(formData.employee_contact)) {
        newErrors.employee_contact = "Contact number must be 10 digits.";
      }

      if (!formData.employee_gender) {
        newErrors.employee_gender = "Please select a Gender.";
      }

      if (!formData.employee_dept_id) {
        newErrors.employee_dept_id = "Please select a department.";
      }

      if (!formData.employee_dateofjoin) {
        newErrors.employee_dateofjoin = "Date of joining is required.";
      }

      if (!formData.employee_country) {
        newErrors.employee_country = "Please select a country.";
      }

      if (!formData.employee_state) {
        newErrors.employee_state = "Please select a state.";
      }

      if (!formData.employee_city) {
        newErrors.employee_city = "Please select a city.";
      }

      if (!formData.employee_address) {
        newErrors.employee_address = "Address is required.";
      }
      if (!formData.employee_type) {
        newErrors.employee_type = "employee type is required.";
      }

      if (!formData.employee_pincode) {
        newErrors.employee_pincode = "Pincode is required.";
      } else if (!/^\d{6}$/.test(formData.employee_pincode)) {
        newErrors.employee_pincode = "Pincode must be 6 digits.";
      }
      return newErrors;
    };

    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setErrors(errors); // Set errors in state for display
      return; // Stop the submission
    }

    console.log("errors--->",errors)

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

      fetchEmployees(); // Refresh the employee list
      closeModal(); // Close the modal
      setErrors({}); // Clear errors after successful submission
    } catch (error) {
      console.error("Error submitting data:", error);
    }
  };

  const capitalize = (name) => {
    if (!name) return "";
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  };

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    // {
    //   Header: "Name",
    //   accessor: (row) =>
    //     `${row.FirstName || ""} ${row.MiddleName || ""} ${
    //       row.LastName || ""
    //     }`.trim(),
    //   id: "FullName", // Provide a unique ID for the column
    // },
    {
      Header: "Name",
      accessor: (row) =>
        `${capitalize(row.FirstName || "")} ${capitalize(
          row.MiddleName || ""
        )} ${capitalize(row.LastName || "")}`.trim(),
      id: "FullName", // Provide a unique ID for the column
    },
    ,
    { Header: "Email", accessor: "Email" },
    { Header: "Department", accessor: "DeptName" }, // Display department name
    { Header: "Contact", accessor: "Contact" },
    { Header: "Address", accessor: "Address" },
    { Header: "Pincode", accessor: "Pincode" },
    { Header: "DOJ", accessor: "DateofJoin" },
    { Header: "DOL", accessor: "DateofLeave" },
    {
      Header: "Is Active",
      accessor: "IsActive",
      Cell: ({ value }) => (value ? "Active" : "Inactive"),
    },
    { Header: "Gender", accessor: "Gender" },
    { Header: "Country", accessor: "Country" },
    { Header: "State", accessor: "State" },
    { Header: "City", accessor: "City" },
    { Header: "Profile", accessor: "Profile" },
    // { Header: "File", accessor: "File" },
    // { Header: "Role", accessor: "Role" },
    { Header: "Designation", accessor: "EmpType" },
  ];

  return (
    <div>
      {/* <ToastContainer /> */}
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
          <FaUserTie /> Employees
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
        <TableOne columns={columns} data={employees.slice().reverse()} />
      )}

      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Employee Form"
        shouldCloseOnOverlayClick={false}
        className="add-employee-modal"
        // shouldCloseOnOverlayClick={false}
        style={{
          content: {
            width: "900px",
          },
        }}
      >
        <h2>{editMode ? "Edit Employee" : "Add Employee"}</h2>
        {/* <h2>{editMode ? "Edit Employee" : "Add Manager"}</h2> */}

        <form onSubmit={handleSubmit}>
          <div className="form-main">
            <div className="form-row">
              <TextField
                label="First Name"
                name="employee_first_name"
                value={formData.employee_first_name}
                error={!!errors.employee_first_name}
                helperText={errors.employee_first_name}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaUser />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                label="Middle Name"
                name="employee_middle_name"
                value={formData.employee_middle_name}
                error={!!errors.employee_middle_name}
                helperText={errors.employee_middle_name}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaUser />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                label="Last Name"
                name="employee_last_name"
                value={formData.employee_last_name}
                error={!!errors.employee_last_name}
                helperText={errors.employee_last_name}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaUser />
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            <div className="form-row">
              <TextField
                label="Email"
                name="employee_email"
                value={formData.employee_email}
                error={!!errors.employee_email}
                helperText={errors.employee_email}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <MdEmail />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                label="Password"
                name="employee_password"
                value={formData.employee_password}
                error={!!errors.employee_password}
                helperText={errors.employee_password}
                onChange={handleInputChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <RiLockPasswordFill />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                label="Confirm Password"
                name="employee_confirm_password"
                // value={formData.employee_password}
                error={!!errors.employee_confirm_password}
                helperText={errors.employee_confirm_password}
                onChange={handleInputChange}
         
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <RiLockPasswordFill />
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            <div className="form-row" style={{ gap: "50px" }}>
              <div className="gender">
              <FormControl style={{ display: "flex" }}   error={!!errors.employee_gender}>
                  <FormLabel id="demo-row-radio-buttons-group-label">
                    Gender{errors.employee_gender && (
                      <FormHelperText>{errors.employee_gender}</FormHelperText>
                   )}
                  </FormLabel>
                  <RadioGroup
                    row
                    aria-labelledby="demo-row-radio-buttons-group-label"
                    name="row-radio-buttons-group"
                    value={formData.employee_gender} // Bind value to formData
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        employee_gender: e.target.value,
                      })
                    } // Update formData on change
                  >
                    <FormControlLabel
                      value="male"
                      control={<Radio />}
                      label="Male"
                    />
                    <FormControlLabel
                      value="female"
                      control={<Radio />}
                      label="Female"
                    />
                    <FormControlLabel
                      value="other"
                      control={<Radio />}
                      label="Other"
                    />
                  </RadioGroup>
                  
                </FormControl>
              </div>
              <div className="emp-contact">
                <TextField
                  label="Contact"
                  name="employee_contact"
                  value={formData.employee_contact}
                  error={!!errors.employee_contact}
                  helperText={errors.employee_contact}
                  onChange={handleInputChange}
                  fullWidth
                  style={{ marginLeft: "8px", width: "190px" }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        style={{ color: "black" }}
                      >
                        <FaMobileRetro />
                      </InputAdornment>
                    ),
                  }}
                />
              </div>
            </div>
            <div className="form-row">
              <TextField
                select
                label="Department"
                name="employee_dept_id"
                value={formData.employee_dept_id}
                error={!!errors.employee_dept_id}
                helperText={errors.employee_dept_id}
                onChange={handleInputChange}
                fullWidth
                style={{ width: "190px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <SlOrganization />
                    </InputAdornment>
                  ),
                }}
              >
                {/* <MenuItem value="">Select State</MenuItem> */}
                {department.map((dept) => (
                  <MenuItem key={dept.DepartmentId} value={dept.DepartmentId}>
                    {dept.DepartmentName}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Designation"
                name="employee_type"
                value={formData.employee_type}
                error={!!errors.employee_type}
                helperText={errors.employee_type}
                onChange={handleInputChange}
                fullWidth
                style={{ width: "195px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <MdBadge />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                type="date"
                label="Date Of Join"
                name="employee_dateofjoin"
                value={formData.employee_dateofjoin}
                error={!!errors.employee_dateofjoin}
                helperText={errors.employee_dateofjoin}
                onChange={handleInputChange}
                InputLabelProps={{ shrink: true }}
                fullWidth
                style={{ width: "190px" }}
              />
            </div>
            <div className="form-row">
              <TextField
                select
                label="Country"
                name="employee_country"
                value={formData.employee_country}
                error={!!errors.employee_country}
                helperText={errors.employee_country}
                onChange={handleInputChange}
                fullWidth
                style={{ width: "190px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <GiWorld />
                    </InputAdornment>
                  ),
                }}
              >
                {/* <MenuItem value="">Select Company</MenuItem> */}
                {country.map((countryData) => (
                  <MenuItem
                    key={countryData.CountryId}
                    value={countryData.CountryId}
                  >
                    {countryData.CountryName}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="State"
                name="employee_state"
                value={formData.employee_state}
                error={!!errors.employee_state}
                helperText={errors.employee_state}
                onChange={handleInputChange}
                fullWidth
                style={{ width: "190px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaCity />
                    </InputAdornment>
                  ),
                }}
                
              >
                {/* <MenuItem value="">Select State</MenuItem> */}
                {state.map((stateData) => (
                  <MenuItem key={stateData.StateId} value={stateData.StateId}>
                    {stateData.StateName}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="City"
                name="employee_city"
                value={formData.employee_city}
                error={!!errors.employee_city}
                helperText={errors.employee_city}
                onChange={handleInputChange}
                fullWidth
                style={{ width: "190px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaTreeCity />
                    </InputAdornment>
                  ),
                }}
                
              >
                {/* <MenuItem value="">Select State</MenuItem> */}
                {city.map((cityData) => (
                  <MenuItem key={cityData.CityId} value={cityData.CityId}>
                    {cityData.CityName}
                  </MenuItem>
                ))}
              </TextField>
            </div>

            <div className="form-row">
              <TextField
                label="Residential Address"
                name="employee_address"
                id="outlined-textarea"
                value={formData.employee_address}
                error={!!errors.employee_address}
                helperText={errors.employee_address}
                onChange={handleInputChange}
                fullWidth
                style={{ width: "385px" }}
                multiline
                rows={1} // You can adjust the number of rows as needed
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <FaAddressCard />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                label="Pincode"
                name="employee_pincode"
                value={formData.employee_pincode}
                error={!!errors.employee_pincode}
                helperText={errors.employee_pincode}
                onChange={handleInputChange}
                // fullWidth
                style={{ width: "190px", marginLeft: "5px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ color: "black" }}>
                      <TbMapPinCode />
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            <div className="form-row">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                value={formData.employee_profile}
                label="Profile"
                name="employee_profile"
              />
              {/* <TextField
                label="Profile"
                name="employee_profile"
                value={formData.employee_profile}
                error={!!errors.employee_profile}
                helperText={errors.employee_profile}
                onChange={handleInputChange}
                // fullWidth
                style={{ width: "595px" }}
              /> */}

              {/* <label>
                Attach File:
                <input
                  type="file"
                  name="employee_attachfile"
                  value={formData.employee_attachfile}
                  onChange={handleInputChange}
                />
              </label> */}
            </div>
          </div>

          <div>
            <div className="all-button-form">
              <button type="submit" className="add-button">
                {editMode ? "Save Changes" : "Add"}
              </button>
              <button
                type="button"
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

export default Employees;
