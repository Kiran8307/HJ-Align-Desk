import React from 'react'

import { useState,useEffect } from 'react'
import axios from 'axios'
const Admindashboard = () => {

 const [data, setData] = useState([]);
  const [hospitals,setHospitals] = useState([]);


useEffect(() => {
    const fetchData = async () => {
        try {
            const hospitalsData = await axios.get("https://hjhelthcare.kisskross.life/api/hospital");
            // const doctorsData = await getRequest("doctor/get-all");
          console.log("hospitals-->",hospitalsData.data)
            // Map hospital names to doctors
           
                return {
                    // hospital_name: hospital ? hospital.hospital_name : "Unknown",
                    // address: `${doctor.doctor_address}, ${doctor.doctor_city}, ${doctor.doctor_state}`,       
                }
            setHospitals(hospitalsData.data);
            // setDoctors(mappedDoctors);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    fetchData();
}, []);

    
  return (
    <div>
      
        <h1 style={{ color: "green" }}>Using JavaScript inbuilt FETCH API</h1>
      <center>
        {hospitals.map((hospital, index) => {
          return (
            <div
              style={{
                width: "15em",
                backgroundColor: "#35D841",
                padding: 2,
                borderRadius: 10,
                marginBlock: 10,
              }}
            >
              <p style={{ fontSize: 20, color: 'white' }}>{hospital.hospital_name}</p>
            </div>
          );
        })}
      </center>
    </div>
  )
}

export default Admindashboard
