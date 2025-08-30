import React from 'react'
import './LoginSignUp.css'

const LoginSignUp = () => {
  return (
    <div className='login-signup'>
      <div className="login-signup-container">
        <h1>Sign Up</h1>
        <div className="login-signup-feilds">
          <input type="text" placeholder='Your Name' />
          <input type="email" placeholder='Email Address' />
          <input type="password" placeholder='Enter Password' />
        </div>
        <button>Continue</button>
        <p className="login-signup-login">
          Already have an account? <span>Login Here</span>
        </p>
        <div className="login-signup-agree">
          <input type="checkbox" name='' id='' />
          <p>By continuing, I agree to the trems of use & privacy policy.</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignUp
