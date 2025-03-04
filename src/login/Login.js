import { React, useState, useEffect } from "react";
import "../login/Login.css";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Import eye icons

const images = [
  "./images/login1.png",
  "./images/login2.png",
  "./images/login3.png",
  // "./images/login-1.png",
];

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showPassword, setShowPassword] = useState(false); // Password visibility state

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);

    // Email validation function
    const validateEmail = (email) => {
      return /\S+@\S+\.\S+/.test(email);
    };

    // Check if email is valid
    if (!email) {
      toast.error("Email is required.");
      setLoading(false);
      return;
    }
    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    // Check if password is entered
    if (!password) {
      toast.error("Password is required.");
      setLoading(false);
      return;
    }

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
        localStorage.setItem("role", user.role);

        navigate("/dashboard");
      } else {
        toast.error("Invalid login credentials");
      }
    } catch (error) {
      console.error(error);
      toast.error("Invalid password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <ToastContainer />
      <div className="image-section">
        <img src={images[currentImageIndex]} alt="Login Illustration" />
      </div>
      <div className="form-section">
        <div className="loader-container">
          {loading ? (
            <div className="loader"></div>
          ) : (
            <div className="right-section-login">
              <div className="logo">
                <img src="./images/aligndesk.png" alt="Align Desk" />
              </div>
              <h2>Log in</h2>
              <div className="input-field">
                <input
                  type="text"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <div className="password-container">
                  <input
                    type={showPassword ? "text" : "password"} // Toggle between text & password
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <span className="eye-icon" onClick={togglePasswordVisibility}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>

                <button className="submit-button" onClick={handleLogin}>
                  Log in
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
