// import { useState } from "react";
// import API from "../api";

// export default function Register() {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [msg, setMsg] = useState("");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await API.post("/auth/register", form);
//       setMsg(res.data.msg);
//     } catch (err) {
//       setMsg(err.response?.data?.msg || "Error");
//     }
//   };

//   return (
//     <div style={{ padding: 30 }}>
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="name" placeholder="Name" onChange={handleChange} /><br/>
//         <input name="email" placeholder="Email" onChange={handleChange} /><br/>
//         <input type="password" name="password" placeholder="Password" onChange={handleChange} /><br/>
//         <button>Register</button>
//       </form>
//       <p>{msg}</p>
//     </div>
//   );
// }

import React, { useState } from "react";
import API from "../api";
import "./register.css";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      setMsg("✅ Registered successfully! You can now log in.");
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      setMsg(err.response?.data?.msg || "❌ Error registering");
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2 className="register-title">Register</h2>
        <form onSubmit={handleSubmit} className="register-form">
          <input
            name="name"
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Register</button>
        </form>
        <p className="message">{msg}</p>
      </div>
    </div>
  );
}

export default Register;

