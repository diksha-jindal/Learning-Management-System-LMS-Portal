import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // mock register — store user locally
    localStorage.setItem("lms_user", JSON.stringify({ email }));
    navigate("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create an account</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" type="email" className="w-full border px-3 py-2 rounded"/>
        <input required value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full border px-3 py-2 rounded"/>
        <button className="w-full bg-indigo-600 text-white py-2 rounded">Sign up</button>
      </form>
    </div>
  );
}

