import React, { useState, useEffect } from "react";
import axios from "axios";
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";


const Department = () => {
  const [department, setDepartment] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch employees data from the API
  const fetchDepartment = async () => {
    setLoading(true); 
    try {
      const response = await axios.get(
        "https://aligndesk.dropyourbusiness.com/api/dept"
      );
      const deptData = response.data.department.map((dept) => ({
        DepartmentId : dept.department_id,
        DepartmentName : dept.department_name,
        DepartmentIsActive : dept.department_isactive,
       }));
      console.log("department-->",deptData)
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

  // Table columns
  const columns = [
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    { Header: "Department Id", accessor:"DepartmentId"},
    { Header: "Department Name", accessor:"DepartmentName"},
    { Header: "Department IsActive", accessor:"DepartmentIsActive",
       Cell: ({ value }) => value ? "Active" : "Inactive" 
  }
  ];

  return (
    <div className="department-page">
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
                    <FaUserTie /> Department
                  </h1>
                  <button style={{width: "150px",
                  padding: "10px",
                  border: "none",
                  borderRadius: "5px", 
                  background:  "#669999",
                  fontSize: "16px",
                  color: "#fff",
                  cursor: "pointer"}}>+Add Department</button>
                    </div>

      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={department.slice().reverse()} />
      )}
    </div>
  );
};

export default Department;