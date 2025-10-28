import React from "react";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("lms_user") || "{}");
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded">Welcome, <strong>{user.email || "Student"}</strong></div>
        <div className="p-4 border rounded">Enrolled courses: <strong>0 (mock)</strong></div>
        <div className="p-4 border rounded">Certificates: <strong>0</strong></div>
      </div>
    </div>
  );
}
