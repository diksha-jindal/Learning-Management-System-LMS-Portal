import React from "react";
import courses from "../constants/courses";
import CourseCard from "../components/CourseCard";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <section className="bg-indigo-600 text-white rounded-lg p-8 mb-8">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-3">Learn in-demand skills — build your future</h1>
            <p className="mb-4">Practical courses, expert instructors, projects and certificates.</p>
            <div className="flex gap-3">
              <Link to="/courses" className="bg-white text-indigo-600 px-4 py-2 rounded">Browse Courses</Link>
              <Link to="/register" className="border border-white px-4 py-2 rounded">Get Started</Link>
            </div>
          </div>
          <div className="flex-1 hidden md:block">
            <img src="/images/hero.png" alt="hero" className="w-full" />
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Popular courses</h2>
          <Link to="/courses" className="text-indigo-600">See all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(c => <CourseCard key={c.id} course={c} />)}
        </div>
      </section>
    </div>
  );
}
