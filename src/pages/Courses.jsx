import { useState } from "react";
import { Search } from "lucide-react";
import coursesData from "../data/coursesData.js";
import CourseCard from "../components/CourseCard.jsx";

function Courses() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredCourses = coursesData.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.instructor.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">All Courses</h1>
          <p className="section-subtitle">
            Browse our catalog and find the right course for your goals.
          </p>
        </div>

        <div className="filter-bar">
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              className="form-input search-input"
              placeholder="Search by course title or instructor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="form-input category-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">All</option>
            <option value="Web Dev">Web Dev</option>
            <option value="AI">AI</option>
            <option value="Data Science">Data Science</option>
          </select>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="course-grid">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No courses found</h3>
            <p>Try a different search keyword or reset the category filter.</p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Courses;
