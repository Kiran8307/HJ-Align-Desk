import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";


const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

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

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    {
      Header: "Name",
      accessor: (row) =>
        `${row.FirstName || ""} ${row.MiddleName || ""} ${row.LastName || ""}`.trim(),
      id: "FullName", // Provide a unique ID for the column
    },
    { Header: "Department Name", accessor: "DeptName" }, // Display department name
    { Header: "Contact", accessor: "Contact" },
    { Header: "Email", accessor: "Email" },
    { Header: "Address", accessor: "Address" },
    { Header: "Pincode", accessor: "Pincode" },
    { Header: "Date of Join", accessor: "DateofJoin" },
    { Header: "Date of Leave", accessor: "DateofLeave" },
    { Header: "Is Active", accessor: "IsActive", Cell: ({ value }) => value ? "Active" : "Inactive" },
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
      <div className="page-head" 
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontSize:"10px",
        marginLeft: "15%",
        marginRight:"2%"
      }}>
      <h1>
        <FaUserTie /> Employees
      </h1>
      <button style={{width: "150px",
      padding: "10px",
      border: "none",
      borderRadius: "5px", 
      background:  "#669999",
      fontSize: "16px",
      color: "#fff",
      cursor: "pointer"}}>+Add Employee  </button>
        </div>

      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={employees.slice().reverse()} />
      )}
    </div>
  );
};

export default Employees;


