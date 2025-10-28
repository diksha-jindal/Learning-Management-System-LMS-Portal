import React from "react";
import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition p-4 bg-white">
      <img src={course.image} alt={course.title} className="h-40 w-full object-cover rounded" />
      <h3 className="mt-3 text-lg font-semibold">{course.title}</h3>
      <p className="text-sm text-gray-500">{course.instructor} • {course.duration}</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-indigo-600 font-bold">₹{course.price}</div>
        <Link to={`/courses/${course.id}`} className="text-sm bg-indigo-600 text-white px-3 py-1 rounded">View</Link>
      </div>
    </div>
  );
}
