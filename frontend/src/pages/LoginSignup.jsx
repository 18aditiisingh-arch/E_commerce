import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';   
import './CSS/LoginSignup.css';

const LoginSignup = () => {
  const navigate = useNavigate();                      
  const [formData, setFormData] = useState({
    
    name: "",
    email: "",
    password: ""
  });

  // improved: use name attribute instead of type detection
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:4000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        alert("User Registered Successfully ✅");
        navigate("/login");                              // ⬅ go to Login page
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>Sign Up</h1>
        <div className="loginsignup-fields">
          <input type="text" name="name" placeholder='Your Name' value={formData.name} onChange={handleChange} />
          <input type="email" name="email" placeholder='Email Address' value={formData.email} onChange={handleChange} />
          <input type="password" name="password" placeholder='Password' value={formData.password} onChange={handleChange} />
        </div>
        <button onClick={handleSubmit}>Continue</button>

        {/* The magic: clicking this goes to /login */}
        <p className="loginsignup-login">
          Already have an account?{" "}
          <Link to="/loginsignup " className="link">Login here</Link>
        </p>

        <div className="loginsignup-agree">
          <input type="checkbox" />
          <p>By continuing, I agree to the terms of use & privacy policy</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup;
