import { React, useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate(); //Navigate to the dashboard
  const [email, setEmail] = useState(""); //store email
  const [password, setPassword] = useState(""); //store password
  const [loading, setLoading] = useState(false); //loading state for the form

  const handlelogin = async (event) => {
    event.preventDefault();
    setLoading(true);

    const payload = {
      Email: email,
      Password: password,
    };

    try {
      const result = await axios.post(
        "https://aligndesk.dropyourbusiness.com/api/login",
        payload
      );
      if (result.status === 200) {
        toast.success("Login successful");
        const user = result.data.data;
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("role", user.role); // Store role in localStorage

        navigate("/dashboard");
      } else {
        toast.error("Invalid login credentials");
      }
    } catch (error) {
      console.error(error);
      toast.error("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <ToastContainer />
      <div className="image-section">
        {/* <img src="./images/login.png" alt="Login Illustration" /> */}
        <h1> Welcome to Align Desk!!</h1>
        {/* <h3></h3> */}
      </div>
        <div className="form-section">
      <div className="loader-container">
        {loading ? (
          <div className="loader"></div>
        ) : (
          <div className="right-section-login">
            <><div className="logo"><img src="./images/aligndesk.png" alt="Align Desk" /></div><h2>Log in</h2><div className="input-field">
                <input
                  type="text"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)} />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)} />

                <button className="submit-button" onClick={handlelogin}>
                  Log in{" "}
                </button>
              </div></>
         </div>
        )} </div>
      </div>
    </div>
  );
};

export default Login;
