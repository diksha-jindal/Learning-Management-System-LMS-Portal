import React from "react";
import courses from "../constants/courses";
import CourseCard from "../components/CourseCard";

export default function Courses() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">All Courses</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => <CourseCard key={course.id} course={course} />)}
      </div>
    </div>
  );
}
