import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Clock, User, CheckCircle } from "lucide-react";
import coursesData from "../data/coursesData.js";
import { AppDataContext } from "../context/AppContext.jsx";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enrolledCourses, enrollCourse } = useContext(AppDataContext);

  const course = coursesData.find((item) => item.id === Number(id));

  if (!course) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state">
            <h3>Course Not Found</h3>
            <p>We could not find the course you are looking for.</p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => navigate("/courses")}
            >
              Back to Courses
            </button>
          </div>
        </div>
      </section>
    );
  }

  const isEnrolled = enrolledCourses.some((item) => item.id === course.id);

  return (
    <section className="page-section">
      <div className="container">
        <button
          type="button"
          className="btn btn-outline btn-sm back-btn"
          onClick={() => navigate("/courses")}
        >
          <ArrowLeft size={16} />
          Back to Courses
        </button>

        <div className="course-details-card">
          <div className="course-details-banner-wrap">
            <img
              src={course.image}
              alt={course.title}
              className="course-details-banner"
            />
          </div>

          <div className="course-details-body">
            <div className="course-details-meta">
              <span className="badge-pill">{course.category}</span>
              <span className="course-rating">
                <Star size={14} fill="currentColor" />
                {course.rating}
              </span>
              <span className="course-duration">
                <Clock size={15} />
                {course.duration}
              </span>
              <span className="course-instructor">
                <User size={15} />
                {course.instructor}
              </span>
            </div>

            <h1 className="course-details-title">{course.title}</h1>
            <p className="course-details-desc">{course.description}</p>

            <div className="course-details-actions">
              {isEnrolled ? (
                <button
                  type="button"
                  className="btn btn-enrolled"
                  disabled
                >
                  <CheckCircle size={18} />
                  Enrolled
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => enrollCourse(course)}
                >
                  Enroll Now
                </button>
              )}

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate("/dashboard")}
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseDetails;
