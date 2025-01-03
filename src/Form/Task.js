import React from 'react'

const Task = () => {
  return (
    <div className="task">          
    <form className="form" onSubmit={handleAdmin}>
      <h2>Task Form</h2>
      <div className="main-form">    
        <div className="left-side">
          <div className="form-group">
            <label htmlFor="taskname">Project Task Name</label>
            <input type="text" id="taskname" placeholder="Project Task Name" />
          </div>
          <div className="form-group">
            <label htmlFor="assignto">AssignTo</label>
            <input type="text" id="assignto" placeholder="AssignTo" />
          </div>
          <div className="form-group">
            <label htmlFor="assignby">AssignBy</label>
            <input type="text" id="assignby" placeholder="AssignBy" />
          </div>
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <input type="text" id="priority" placeholder="Priority" />
          </div>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" placeholder="Title" />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input type="text" id="description" placeholder="description" />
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

export default Task
