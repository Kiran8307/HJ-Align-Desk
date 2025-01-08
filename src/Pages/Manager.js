import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
import Modal from "react-modal";
import "./../style/common.css";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [department, setDepartment] = useState([]);
  const [country, setCountry] = useState([]);
  const [state, setState] = useState([]);
  const [city, setCity] = useState([]);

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
    employee_role: "M",
    employee_type: "Developer role",
  });

  const [editMode, setEditMode] = useState(false);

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

  // Fetch Country data from the API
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
      console.log("countryData-->",country)
      setCountry(countryData);
    } catch (error) {
      console.error("Error fetching country data:", error);
    }
    setLoading(false);
  };

  // Fetch State data based on selected Country
  const fetchState = async (countryId) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/states/${countryId}`
      );
      console.log("stateData-->",response.data)
      const stateData = response.data.data.map((state) => ({
        StateId: state.id,
        StateName: state.name,
      }));
      console.log("stateData-->",stateData)

      setState(stateData);
      setCity([]); // Clear cities when country or state changes
    } catch (error) {
      console.error("Error fetching state data:", error);
    }
    setLoading(false);
  };

  // Fetch City data based on selected State
  const fetchCity = async (stateId) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://aligndesk.dropyourbusiness.com/api/cities/${stateId}`
      );
      const cityData = response.data.data.map((city) => ({
        CityId: city.id,
        CityName: city.name,
      }));
      setCity(cityData);
    } catch (error) {
      console.error("Error fetching city data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDepartment();
    fetchCountry();
  }, []);

  useEffect(() => {
    if (formData.employee_country) {
      fetchState(formData.employee_country); // Fetch states when a country is selected
    }
  }, [formData.employee_country]);

  useEffect(() => {
    if (formData.employee_state) {
      fetchCity(formData.employee_state); // Fetch cities when a state is selected
    }
  }, [formData.employee_state]);

  // Fetch employee data from the API
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/emp"
      );
      console.log(response);
      const employeeData = response.data.employees
        .filter((emp) => emp.employee_role === "M") // Filter only employees with role "Mz"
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
        employee_role: "M",
        employee_type: "Developer role",
        Employee_id: "",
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

      fetchEmployees(); // Refresh data
      closeModal();
    } catch (error) {
      console.error("Error submitting data:", error);
    }
  };

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    {
      Header: "Name",
      accessor: (row) =>
        `${row.FirstName || ""} ${row.MiddleName || ""} ${
          row.LastName || ""
        }`.trim(),
      id: "FullName", // Provide a unique ID for the column
    },
    { Header: "Email", accessor: "Email" },
    { Header: "Department Name", accessor: "DeptName" }, // Display department name
    { Header: "Contact", accessor: "Contact" },
    { Header: "Address", accessor: "Address" },
    { Header: "Pincode", accessor: "Pincode" },
    { Header: "Date of Join", accessor: "DateofJoin" },
    { Header: "Date of Leave", accessor: "DateofLeave" },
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
    { Header: "File", accessor: "File" },
    { Header: "Role", accessor: "Role" },
    { Header: "Emp Type", accessor: "EmpType" },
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
          <FaUserTie /> Manager
        </h1>
        <button className="add-button" onClick={() => openModal()}>
          + Add Manager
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
        contentLabel="Manager Form"
        className="add-manager-modal"
        style={{
          content: {
            width: "900px",
          },
        }}
      >
        <h2>{editMode ? "Edit Manager" : "Add Manager"}</h2>
        {/* <h2>{editMode ? "Edit Employee" : "Add Manager"}</h2> */}

        <form onSubmit={handleSubmit}>
          <div className="form-main">
            <div className="form-left">
              <label>
                First Name:
                <input
                  type="text"
                  name="employee_first_name"
                  value={formData.employee_first_name}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Middle Name:
                <input
                  type="text"
                  name="employee_middle_name"
                  value={formData.employee_middle_name}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Last Name:
                <input
                  type="text"
                  name="employee_last_name"
                  value={formData.employee_last_name}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Email:
                <input
                  type="email"
                  name="employee_email"
                  value={formData.employee_email}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                PassWord:
                <input
                  type="password"
                  name="employee_password"
                  value={formData.employee_password}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Contact:
                <input
                  type="number"
                  name="employee_contact"
                  value={formData.employee_contact}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Manager Address:
                <input
                  type="text"
                  name="employee_address"
                  value={formData.employee_address}
                  onChange={handleInputChange}
                />
              </label>
            </div>

            <div className="middle-class">
              <label>
                Manager Pincode:
                <input
                  type="number"
                  name="employee_pincode"
                  value={formData.employee_pincode}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Manager Gender:
                <select
                  type="text"
                  name="employee_gender"
                  value={formData.employee_gender}
                  onChange={handleInputChange}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </label>

              {/* <label>
                      IsActive:
                      <input
                        type="text"
                        name="employee_isactive"
                        value={formData.employee_isactive}
                        onChange={handleInputChange}
                      />
                    </label> */}

              <label>
                Department:
                <select
                  name="employee_dept_id"
                  value={formData.employee_dept_id}
                  onChange={handleInputChange}
                >
                  <option value="">Select Department</option>
                  {department.map((dept) => (
                    <option key={dept.DepartmentId} value={dept.DepartmentId}>
                      {dept.DepartmentName}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Country:
                <select
                  name="employee_country"
                  value={formData.employee_country}
                  onChange={handleInputChange}
                >
                  <option value="">Select Country</option>
                  {country.map((countryData) => (
                    <option key={countryData.CountryId} value={countryData.CountryId}>
                      {countryData.CountryName}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                State:
                <select
                  name="employee_state"
                  value={formData.employee_state}
                  onChange={handleInputChange}
                >
                  <option value="">Select State</option>
                  {state.map((stateData) => (
                    <option key={stateData.StateId} value={stateData.StateId}>
                      {stateData.StateName}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                City:
                <select
                  name="employee_city"
                  value={formData.employee_city}
                  onChange={handleInputChange}
                >
                  <option value="">Select City</option>
                  {city.map((cityData) => (
                    <option key={cityData.CityId} value={cityData.CityId}>
                      {cityData.CityName}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="form-right">
              <label>
                Date of Join:
                <input
                  type="date"
                  name="employee_dateofjoin"
                  value={formData.employee_dateofjoin}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Date of leave:
                <input
                  type="date"
                  name="employee_dateofleave"
                  value={formData.employee_dateofleave}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Profile:
                <input
                  type="url"
                  name="employee_profile"
                  value={formData.employee_profile}
                  onChange={handleInputChange}
                />
              </label>

              {/* <label>
                Employee Role:
                <input
                  type="type"
                  name="employee_role"
                  value={formData.employee_role}
                  onChange={handleInputChange}
                />
              </label> */}

              <label>
                Employee Type:
                <input
                  type="type"
                  name="employee_type"
                  value={formData.employee_type}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Attach File:
                <input
                  type="file"
                  name="employee_attachfile"
                  value={formData.employee_attachfile}
                  onChange={handleInputChange}
                />
              </label>
            </div>
          </div>
          <div className="all-button-form">
            <button type="submit" className="add-button">
              {editMode ? "Save Changes" : "Add Employee"}
            </button>
            <button type="button" onClick={closeModal}>
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Employees;
