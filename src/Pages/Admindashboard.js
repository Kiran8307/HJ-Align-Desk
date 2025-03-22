import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaBuilding, FaProjectDiagram, FaUsers, FaTasks, FaSitemap, FaUsersCog } from "react-icons/fa"; // Importing icons
import "../style/dashboard.css"; // Import CSS for styling
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
const COLORS = ["#0088FE","#00C49F"," #ff66cc","#FF8042","#845EC2","#FF0000" ];
const Admindashboard = () => {
  const [Data, setDashboardData] = useState([]);
  const [comapnys, setCompanys] = useState(0);
  const [projects, setProjects] = useState(0);
  const [employees, setEmployees] = useState(0);
  const [tasks, setTasks] = useState(0);
  const [teams, setTeams] = useState(0);
  const [departments, setDepartments] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const companysData = await axios.get("https://aligndesk.dropyourbusiness.com/api/company");
        setCompanys(companysData.data.company.length || 0);
        const projectsData = await  axios.get("https://aligndesk.dropyourbusiness.com/api/projects");
        setProjects(projectsData.data.project.length || 0);
        const employeesData = await  axios.get("https://aligndesk.dropyourbusiness.com/api/emp");
        setEmployees(employeesData.data.employees.length || 0);
        const tasksData = await  axios.get("https://aligndesk.dropyourbusiness.com/api/tasks");
        setTasks(tasksData.data.task.length || 0);
        const teamsData = await  axios.get("https://aligndesk.dropyourbusiness.com/api/teams");
        setTeams(teamsData.data.team.length || 0);
        const departmentsData = await  axios.get("https://aligndesk.dropyourbusiness.com/api/dept");
        setDepartments(departmentsData.data.department.length || 0);
        const pieData = [
          { name: "Companies", value: companysData.data.company.length || 0 },
          { name: "Departments", value: departmentsData.data.department.length || 0 },
          { name: "Projects", value: projectsData.data.project.length || 0 },
          { name: "Employees", value: employeesData.data.employees.length || 0 },
          { name: "Teams", value: teamsData.data.team.length || 0 },
          { name: "Tasks", value: tasksData.data.task.length || 0 },
        ];
        setDashboardData(pieData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };
    fetchData();
  }, []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userData = JSON.parse(localStorage.getItem("user"));
  const userId = userData?.id;
  // if (loading) return <p>Loading dashboard data...</p>;
  //Only show the error message if there's an actual API failure, not when tasks are 0
  if (error) return <p className="error">{error}</p>;
  const noTasks = Object.values(Data).every((count) => count === 0);
  return (
    <div className="dashboard-main">
      <div className="dashboard">
        <div className="card total-companies">
          <div className="icon-bg">
            <FaBuilding />
          </div>
          <div className="card-text">
            <h3>Total Companies</h3>
            <p>{comapnys}</p>
          </div>
        </div>
        <div className="card total-departments">
          <div className="icon-bg">
            <FaSitemap />
          </div>
          <div className="card-text">
            <h3>Total Departments</h3>
            <p>{departments}</p>
          </div>
        </div>
        <div className="card total-projects">
          <div className="icon-bg">
            <FaProjectDiagram />
          </div>
          <div className="card-text">
            <h3>Total Projects</h3>
            <p>{projects}</p>
          </div>
        </div>
        <div className="card total-employees">
          <div className="icon-bg">
            <FaUsers />
          </div>
          <div className="card-text">
            <h3>Total Employees</h3>
            <p>{employees}</p>
          </div>
        </div>
        <div className="card total-teams">
          <div className="icon-bg">
            <FaUsersCog />
          </div>
          <div className="card-text">
            <h3>Total Teams</h3>
            <p>{teams}</p>
          </div>
        </div>
        <div className="card total-tasks">
          <div className="icon-bg">
            <FaTasks />
          </div>
          <div className="card-text">
            <h3>Total Tasks</h3>
            <p>{tasks}</p>
          </div>
        </div>
      </div>
    
    <div className="chart-main-container">
    <div className="chart-container">
        <h3>OverAll Overview</h3>
        <ResponsiveContainer height={300}>
          <PieChart>
            <Pie
              data={Data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {Data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      </div>
    </div>
  );
};


export default Admindashboard;