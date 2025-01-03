import React from "react";
import "../Admin/admin.css";
import { MdAttachFile } from "react-icons/md"; //import attach file
// import { IoMdRadioButtonOn } from "react-icons/io"; //import radio button

const Admin = () => {

  const handleAdmin = () =>{
   console.log("handleadmin") 
  }
  return (
    <div className="admin">
      
      <form className="form" onSubmit={handleAdmin}>
        <h2>Employee Form</h2>
        <div className="main-form">

          <div className="left-side">
            <div className="form-group">
              <label htmlFor="fname">First Name</label>
              <input type="text" id="fname" placeholder="First Name" />
            </div>
            <div className="form-group">
              <label htmlFor="mname">Middle Name</label>
              <input type="text" id="mname" placeholder="Middle Name" />
            </div>
            <div className="form-group">
              <label htmlFor="lname">Last Name</label>
              <input type="text" id="lname" placeholder="Last Name" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="text" id="email" placeholder="Your Email" />
            </div>
            <div className="form-group">
              <label htmlFor="city">City</label>
              <select name="city" id="city">
                <option value={{}}>Anand</option>
              </select>
              {/* <input type="text" id="city" placeholder="City" /> */}
            </div>
            <div className="form-group">
              <label htmlFor="state">State</label>
              {/* <input type="text" id="state" placeholder="State" /> */}
              <select name="state" id="state">
                <option value={{}}>Gujarat</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="country">Country</label>
              {/* <input type="text" id="country" placeholder="Country" /> */}
              <select name="state" id="state">
                <option value={{}}>India</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input type="text" id="address" placeholder="Address" />
            </div>
            <div className="form-group">
              <label htmlFor="pincode">Pincode</label>
              <input type="text" id="pincode" placeholder="Pincode" />
            </div>
          </div>

          <div className="right-side">           
            <div className="form-group">
            <label htmlFor="contact">Contact</label>
            <input type="text" id="contact" placeholder="Contact" />
            </div>
            <div className="form-group">
              <label htmlFor="contact">Gender</label>
              Male<input type="radio" id="gender" name="male"/>
              Female<input type="radio" id="gender" name="Female"/>
              {/* <IoMdRadioButtonOn />Male
              <IoMdRadioButtonOn />FeMale */}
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
            <div className="form-group">
              <label htmlFor="attachfile">AttachFile</label>
              {/* <input type="text" id="attachfile" placeholder="AttachFile" /> */}
              <MdAttachFile />
            </div>
            <div className="form-group">
              <label htmlFor="isactive">IsActive</label>
              <input type="text" id="isactive" placeholder="IsActive" />
            </div>
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <input type="text" id="role" placeholder="Role" />
            </div>
            <div className="form-group">
              <label htmlFor="type">Type</label>
              <input type="text" id="type" placeholder="Type" />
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
