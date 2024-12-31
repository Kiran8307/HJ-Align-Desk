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
  // const fetchEmployees = async () => {
  //   setLoading(true);
  //   try {
  //     const response = await axios.get(
  //       "https://panel.radhetowing.com/api/employees"
  //     );
  //     const employeeData = response.data.data.map((emp) => ({
  //       id: emp.id,
  //       Username: emp.Username,
  //       FirstName: emp.FirstName,
  //       LastName: emp.LastName,
  //       DOB: emp.DOB,
  //       DOJ: emp.DOJ,
  //       Contact: emp.Contact,
  //       Email: emp.Email,
  //       IsActive: emp.IsActive,
  //     }));
  //     setEmployees(employeeData);
  //   } catch (error) {
  //     console.error("Error fetching employee data:", error);
  //   //   toast.error("Error fetching employee data.");
  //   }
  //   setLoading(false);
  // };

  // useEffect(() => {
  //   fetchEmployees();
  // }, []);

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    { Header: "Username", accessor: "Username" },
    { Header: "First Name", accessor: "FirstName" },
    { Header: "Last Name", accessor: "LastName" },
    { Header: "DOB", accessor: "DOB" },
    { Header: "DOJ", accessor: "DOJ" },
    { Header: "Contact", accessor: "Contact" },
    { Header: "Email", accessor: "Email" },
    {
      Header: "Status",
      accessor: "status",
      Cell: ({ row }) => {
        const isActive = row.original.IsActive;
        return (
          <span style={{ color: isActive ? "green" : "red" }}>
            {isActive ? "Active" : "Inactive"}
          </span>
        );
      },
    },
  ];

  return (
    <div className="employees-page">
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
        <FaUserTie /> Employees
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

export default Employees;


