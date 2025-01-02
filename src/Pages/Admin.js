import React from "react";
import "../Admin/admin.css";
const Admin = () => {

  const handleAdmin = () =>{
   console.log("handleadmin") 
  }
  return (
    <div className="admin">
      
      <form className="form" onSubmit={handleAdmin}>
        <h2>AdminForm</h2>
        <div className="main-form">

          <div className="left-side">
            <div className="form-group">
              <label htmlFor="country">Country Name</label>
              <input type="text" id="countryname" placeholder="Country Name" />
            </div>
            <div className="form-group">
              <label htmlFor="state">State Name</label>
              <input type="text" id="statename" placeholder="State Name" />
            </div>
            <div className="form-group">
              <label htmlFor="city">City Name</label>
              <input type="text" id="cityname" placeholder="City Name" />
            </div>
            <div className="form-group">
              <label htmlFor="username">Admin Full Name</label>
              <input type="text" id="adminname" placeholder="Your Name" />
            </div>

            <div className="form-group">
              <label htmlFor="email">Admin Email</label>
              <input type="email" id="email" placeholder="Your Email" />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" placeholder="Password" />
            </div>
            <div className="form-group">
              <label htmlFor="state">Address</label>
              <input type="text" id="address" placeholder="Address" />
            </div>
          </div>

          <div className="right-side">
            {/* <div className="form-group">
              <label htmlFor="islastlogin">IsLastLogin</label>
              <input type="text" id="islastlogin" placeholder="IsLastLogin" />
            </div> */}
       
            <div className="form-group">
              <label htmlFor="city">Pincode</label>
              <input type="text" id="pincode" placeholder="Pincode" />
            </div>
            <div className="form-group">
              <label htmlFor="gender">Gender</label>
              <input type="text" id="gender" placeholder="Gender" />
            </div>
            <div className="form-group">
              <label htmlFor="contact">Contact</label>
              <input type="text" id="contact" placeholder="Contact" />
            </div>
            <div className="form-group">
              <label htmlFor="dateofjoin">Date Of Join</label>
              <input type="text" id="dateofjoin" placeholder="DateofJoin" />
            </div>
            <div className="form-group">
              <label htmlFor="dateofleave">Date of Leave</label>
              <input type="text" id="dateofleave" placeholder="Dateofleave" />
            </div>
            <div className="form-group">
              <label htmlFor="profile">Profile</label>
              <input type="text" id="profile" placeholder="Profile" />
            </div>
          </div>
        </div>
        <button type="submit" className="btn">
          submit
        </button>
      </form>
    </div>
  
  );
};

export default Admin;
