import React from 'react'

const Department = () => {
  return (
    <div className="dept">          
    <form className="form" onSubmit={handleAdmin}>
      <h2>Department Form</h2>
      <div className="main-form">    
        <div className="left-side">
          <div className="form-group">
            <label htmlFor="deptname">Department Name</label>
            <input type="text" id="deptname" placeholder="Department Name" />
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

export default Department