import { useNavigate } from "react-router-dom";
import { Sparkles, GraduationCap, Clock, Award, ArrowRight } from "lucide-react";
import coursesData from "../data/coursesData.js";
import CourseCard from "../components/CourseCard.jsx";

function Home() {
  const navigate = useNavigate();
  const popularCourses = coursesData.slice(0, 3);

  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Learn Modern Tech Skills</span>
          </div>
          <h1 className="hero-title">
            Upgrade Your Career with{" "}
            <span className="hero-highlight">LearnHub</span>
          </h1>
          <p className="hero-subtitle">
            Explore practical, beginner-friendly courses in Web Development,
            Artificial Intelligence, and Data Science taught by experienced
            instructors.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate("/courses")}
            >
              Explore Courses
              <ArrowRight size={18} />
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate("/dashboard")}
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Learn With Us?</h2>
            <p className="section-subtitle">
              Everything you need to build strong skills at your own pace.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <GraduationCap size={24} />
              </div>
              <h3 className="feature-title">Expert Instructors</h3>
              <p className="feature-desc">
                Learn directly from industry practitioners with clear, structured
                lessons designed for beginners and builders.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon secondary">
                <Clock size={24} />
              </div>
              <h3 className="feature-title">Learn at Your Pace</h3>
              <p className="feature-desc">
                Access your enrolled courses anytime, save study notes in your
                dashboard, and revisit concepts whenever you need.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon accent">
                <Award size={24} />
              </div>
              <h3 className="feature-title">Practical Curriculum</h3>
              <p className="feature-desc">
                Focus on real-world projects in Web Dev, AI, and Data Science
                that prepare you for interviews and work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header">
              <h2 className="section-title">Popular Courses</h2>
              <p className="section-subtitle">
                Start with our top-rated courses chosen by students.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => navigate("/courses")}
            >
              View All Courses
            </button>
          </div>

          <div className="course-grid">
            {popularCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
