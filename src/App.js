
import './App.css';
import Login from './login/Login';
import { BrowserRouter } from 'react-router-dom';
import { Route } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import Admindashboard from './Pages/Admindashboard';
import { useState, useEffect } from 'react';
import Admin from './Pages/Admin';
import Layout from './Layout/Layout';
import Company from './Pages/Company';
import Manager from './Pages/Manager';
import Employee from './Pages/Employee';
import Project from './Pages/Project';
import Department from './Pages/Department';
import Team from './Pages/Team';
import Report from './Pages/Report';
import TaskPage from './Pages/TaskPage';
import TaskUpdate from './Pages/TaskUpdate';
import SubTeam from './Pages/SubTeam'
import Fake from './Pages/fake';

function App() {
 
  return (
    <div className="App">
    <BrowserRouter>
        <Routes>
            <Route exact path='/' element={<Login/>}>                    
            </Route>
            <Route exact path='/dashboard' element={<Layout><Admindashboard/></Layout>}>                    
            </Route>
            <Route exact path='/admin' element={<Layout><Admin /></Layout>}>                    
            </Route>
            <Route exact path='/company' element={<Layout><Company/></Layout>}>                    
            </Route>
            <Route exact path='/manager' element={<Layout><Manager/></Layout>}>                    
            </Route>
            <Route exact path='/employee' element={<Layout><Employee/></Layout>}>                    
            </Route>
            <Route exact path='/project' element={<Layout><Project/></Layout>}>                    
            </Route>
            <Route exact path='/team' element={<Layout><Team/></Layout>}>                    
            </Route>
            <Route exact path='/subteam' element={<Layout><SubTeam/></Layout>}>                    
            </Route>
            <Route exact path='/department' element={<Layout><Department/></Layout>}>                    
            </Route>
            {/* <Route exact path='/report' element={<Layout><Report/></Layout>}>                    
            </Route> */}
            <Route exact path='/task' element={<Layout><TaskPage/></Layout>}>                    
            </Route>
            <Route exact path='/taskupdate' element={<Layout><TaskUpdate/></Layout>}>                    
            </Route>
            <Route exact path='/fake' element={<Layout><Fake/></Layout>}>                    
            </Route>
            
        </Routes>
    </BrowserRouter>   
    

     
    </div>
    
  );
}

export default App;
