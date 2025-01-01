import { useEffect, useState } from 'react';
import React from 'react';
import axios from 'axios';
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
const Team = () => {
  const [team,setTeam]=useState([]);
    const [loading,setLoading]=useState(true);

    //featch Team data frome the API
    const fetchTeam= async()=>{
        setLoading(true);
        try {
            const response = await axios.get("https://aligndesk.dropyourbusiness.com/api/teams");
            const teamData=response.data.team.map((t)=>({
            TeamId:t.team_id,
            TeamProjectID:t.team_project_id,
            TemEmpId:t.team_employee_id,
            TeamName:t.team_name,
            TeamIsActive:t.team_isactive,
            }));
            console.log("team-->",teamData)
            setTeam(teamData);
        } catch (error) {
            console.error("Error Ferching Employee Data: ",error);
        }
        setLoading(false);
    }

useEffect(()=>{
    fetchTeam();
},[]);

//Table columns
const columns=[
    { Header: "ID", accessor: (row, index) => index + 1, id: "index" },
    { Header: "TeamId", accessor: "TeamId"},
    {
      Header: "TeamProjectID",
      accessor: "TeamProjectID", // Matches the property name in the data
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A")
    },
    {
      Header: "TemEmpId",
      accessor: "TemEmpId", // Matches the property name in the data
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A")
    }
    
    ,
    
    { Header: "TeamName", accessor: "TeamName"},
    { Header: "TeamIsActive", accessor: "TeamIsActive",
      Cell: ({ value }) => value ? "Active" : "Inactive"
    },
];
  return (
    <div>
        <h1
            style={{
            display: "flex",
            textAlign: "center",
            gap: "6px",
            alignItems: "center",
            fontSize: "25px",
        }}
        >
        <FaUserTie /> Tasks
    </h1>
    {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <TableOne columns={columns} data={team.slice().reverse()} />
      )}
    </div>
  )
}

export default Team
