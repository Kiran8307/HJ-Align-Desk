import React from 'react'
import "../Form/project.css";
const Project = () => {
  return (
    <div className="project">          
          <form className="form" onSubmit={handleAdmin}>
            <h2>Project Form</h2>
            <div className="main-form">    
              <div className="left-side">
                <div className="form-group">
                  <label htmlFor="cname">Company Name</label>
                  <input type="text" id="cname" placeholder="Company Name" />
                </div>
                <div className="form-group">
                  <label htmlFor="pname">Project Name</label>
                  <input type="text" id="pname" placeholder="Project Name" />
                </div>
                <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <input type="text" id="description" placeholder="Description" />
                </div>
                <div className="form-group">
                  <label htmlFor="priority">Priority</label>
                  <input type="text" id="priority" placeholder="Priority" />
                </div>
                <div className="form-group">
                  <label htmlFor="duration">Duration</label>
                  <input type="text" id="duration" placeholder="Duration" />
                </div>
                <div className="form-group">
                  <label htmlFor="isstart">IsStart</label>
                  <input type="text" id="isstart" placeholder="IsStart" />
                </div>
              </div>
    
              <div className="right-side">           
                <div className="form-group">
                <label htmlFor="iscompleted">IsCompleted</label>
                <input type="text" id="iscompleted" placeholder="IsCompleted" />
                </div>
                <div className="form-group">
                  <label htmlFor="isactive">IsActive</label>
                  <select name="isactive" id="isactive">
                <option value={{}}>Active</option>
                <option value={{}}>InActive</option>
              </select>
                </div>
                <div className="form-group">
                  <label htmlFor="status">Status</label>
                  <input type="text" id="status" placeholder="Status" />
                </div>
                <div className="form-group">
                  <label htmlFor="attachfile">AttachFile</label>
                  <input type="file" id="attachfile" placeholder="AttachFile" />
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

export default Project