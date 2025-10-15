import React from 'react'
import '../styling/login.css'
function Login() {
  return (
    <div className='main'>
   <div class="card">
    <h2>Login</h2>
    <input type="email" id="loginEmail" placeholder="Email" />
    <input type="password" id="loginPassword" placeholder="Password" />
    <button class="login-btn" onclick="login()">Login</button>
    <button class="signup-btn" onclick="openModal()">Signup</button>
    <div id="result"></div>

  </div>

  {/* <!-- Signup Modal --> */}
  <div id="signupModal" class="modal">
    <div class="modal-content">
      <span class="close" onclick="closeModal()">✖</span>
      <h2>Signup</h2>
      <input type="text" id="signupName" placeholder="Name" />
      <input type="email" id="signupEmail" placeholder="Email" />
      <input type="password" id="signupPassword" placeholder="Password" />

      <button class="signup-btn" onclick="signup()">Signup</button>
    </div>
  </div>   
    </div>
  )
}

export default Login
