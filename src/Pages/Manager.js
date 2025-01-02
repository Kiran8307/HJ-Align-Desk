import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";


const Manager = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch employees data from the API
  const fetchEmployees = async () => {
    setLoading(true); 
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/emp"
      );
      const employeeData = response.data.employee
        .filter((emp) => emp.employee_role === "M") // Filter only roles with "E"
        .map((emp) => ({
          Employee_id: emp.employee_id,
          dept_id: emp.employee_dept_id,
          country_id: emp.employee_country,
          state_id: emp.employee_state,
          city_id: emp.employee_city,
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
      // toast.error("Error fetching employee data.");
    }
    setLoading(false);
  };
  

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    { Header: " Employee Id", accessor: "Employee_id" },
    { Header: "Dept Id", accessor: "dept_id" },
    {
      Header: "Name",
      accessor: (row) =>
        `${row.FirstName || ""} ${row.MiddleName || ""} ${row.LastName || ""}`.trim(),
      id: "FullName" // Provide a unique ID for the column
    }
,    
    { Header: "Email", accessor: "Email" },
    // { Header: "IsLastLogin", accessor: "IsLastLogin" },
    { Header: "Address", accessor: "Address" },
    { Header: "Pincode", accessor: "Pincode" },
    { Header: "DateofJoin", accessor: "DateofJoin" },
    { Header: "DateofLeave", accessor: "DateofLeave" },
    { Header: "IsActive", accessor: "IsActive", Cell: ({ value }) => value ? "Active" : "Inactive"  },
    { Header: "Gender", accessor: "Gender" },
    { Header: "Contact", accessor: "Contact" },
    { Header: "City Id", accessor: "city_id" },
    { Header: "State Id", accessor: "state_id" },
    { Header: "Country id", accessor: "country_id" },
    { Header: "Profile", accessor: "Profile" },
    { Header: "File", accessor: "File" },
    { Header: "Role", accessor: "Role" },
    { Header: "EmpType", accessor: "EmpType" },
  ];

  return (
    <div>
      {/* <ToastContainer /> */}
      <h1
        style={{
          display: "flex",
          textAlign: "center",
          gap: "6px",
          alignItems: "center",
          fontSize: "25px",
        }}
      >
        <FaUserTie /> Manager 
      </h1>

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

export default Manager;


