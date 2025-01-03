import { useEffect, useState } from 'react';
import React from 'react';
import axios from 'axios';
import TableOne from "../Table/TableOne"; // Import your table component
import { FaUserTie } from "react-icons/fa";
const Team = () => {
  const [team,setTeam]=useState([]);
    const [loading,setLoading]=useState(true);
  const [teanMap,setTeamMap]=useState({})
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
    { Header: "Team Id", accessor: "TeamId"},
    {
      Header: "Team Project ID",
      accessor: "TeamProjectID", 
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A")
    },
    {
      Header: "Team Emp Name",
      accessor: "TemEmpId", 
      Cell: ({ value }) => (value ? value.toLocaleString() : "N/A")
    }
    
    ,
    
    { Header: "Team Name", accessor: "TeamName"},
    { Header: "IsActive", accessor: "TeamIsActive",
      Cell: ({ value }) => value ? "Active" : "Inactive"
    },
];
  return (
    <div>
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
                      <FaUserTie /> Team
                    </h1>
                    <button style={{width: "150px",
                    padding: "10px",
                    border: "none",
                    borderRadius: "5px", 
                    background:  "#669999",
                    fontSize: "16px",
                    color: "#fff",
                    cursor: "pointer"}}>+Add Members</button>
                      </div>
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
