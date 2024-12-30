import React from 'react'
import './Login.css'
const Login = () => {
  return (
    <div>
        {/* <div classNameName="container">
            <div classNameName="form-section">
                <h2>Login into your Account</h2>
                <form>
                    <label for="email">Email address</label>
                    <input type="email" id="email" placeholder="Enter your email"/>
                    <label for="password">Password</label>
                    <input type="password" id="password" placeholder="Enter your password"/>
                    <a href="#">Forgot password?</a>
                    <button type="submit">Log in</button>
                </form>
            </div>
            <div classNameName="illustration-section">
                <img src="./images/login-1.png" alt="Illustration"/>
            </div>
          </div> */}
          <div class="container">
        <div class="image-section"></div>
        <div class="form-section">
            <div class="logo">FREEPIK</div>
            <h2>Log in</h2>
            <div class="input-field">
                <input type="text" placeholder="Email"/>
            </div>
            <div class="input-field">
                <input type="password" placeholder="Password">
            </div>
            <button class="submit-button">Log in</button>
        </div>
    </div>
    </div>
  )
}

export default Login
