// import { useState } from "react";
// import { API } from "../api";

// export default function Login() {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [msg, setMsg] = useState("");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await API.post("/auth/login", form);
//       localStorage.setItem("token", res.data.token);
//       setMsg("Login successful!");
//     } catch (err) {
//       setMsg(err.response?.data?.msg || "Error");
//     }
//   };

//   return (
//     <div style={{ padding: 30 }}>
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="email" placeholder="Email" onChange={handleChange} /><br/>
//         <input type="password" name="password" placeholder="Password" onChange={handleChange} /><br/>
//         <button>Login</button>
//       </form>
//       <p>{msg}</p>
//     </div>
//   );
// }



import React, { useState } from "react";
// import API from "./api";
import "./Login.css";
import { Link } from "react-router-dom";
import API from "../api";


function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      setMsg("✅ Login successful!");
    } catch (err) {
      setMsg(err.response?.data?.msg || "❌ Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
      <Link to='/home' type="submit">Login</Link>
        </form>
        <p className="message">{msg}</p>
      </div>
    </div>
  );
}

export default Login;
