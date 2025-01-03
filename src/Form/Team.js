import React from 'react'

const Team = () => {
  return (
    <div className="team">          
    <form className="form" onSubmit={handleAdmin}>
      <h2>Team Form</h2>
      <div className="main-form">    
        <div className="left-side">
          <div className="form-group">
            <label htmlFor="pname">Project Team Name</label>
            <input type="text" id="pname" placeholder="Project Team Name" />
          </div>
          <div className="form-group">
            <label htmlFor="empname">Employee Name</label>
            <input type="text" id="empname" placeholder="Employee Name" />
          </div>
          <div className="form-group">
            <label htmlFor="tname">Team Name</label>
            <input type="text" id="tname" placeholder="Team Name" />
          </div>
          <div className="form-group">
            <label htmlFor="isactive">IsActive</label>
            <select name="isactive" id="isactive">
          <option value={{}}>Active</option>
          <option value={{}}>InActive</option>
        </select>
          </div>
        </div>
        </div>
      <button type="submit" className="btn">
        submit
      </button>
    </form>
  </div>
  )
}

export default Team