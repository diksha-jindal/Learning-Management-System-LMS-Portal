import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import courses from "../constants/courses";

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === id);
  const navigate = useNavigate();

  if (!course) return <div>Course not found</div>;

  const enroll = () => {
    const user = localStorage.getItem("lms_user");
    if (!user) return navigate("/login");
    alert(`Enrolled in ${course.title} — (mock)`);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <img src={course.image} alt={course.title} className="w-full h-64 object-cover rounded mb-4"/>
      <h1 className="text-2xl font-bold">{course.title}</h1>
      <p className="text-gray-600">{course.instructor} • {course.duration} • {course.lessons} lessons</p>
      <p className="mt-4">{course.description}</p>

      <div className="mt-6 flex gap-4">
        <button onClick={enroll} className="bg-indigo-600 text-white px-4 py-2 rounded">Enroll Now — ₹{course.price}</button>
        <button onClick={() => navigate(-1)} className="border px-4 py-2 rounded">Go Back</button>
      </div>
    </div>
  );
}
