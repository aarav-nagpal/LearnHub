import { useContext } from "react";
import { Link } from "react-router-dom";
import { Star, Clock, User } from "lucide-react";
import { AppDataContext } from "../context/AppContext.jsx";

function CourseCard(props) {
  const course = props.course;
  const { enrolledCourses } = useContext(AppDataContext);

  const isEnrolled = enrolledCourses.some((item) => item.id === course.id);

  return (
    <div className="course-card">
      <div className="course-card-image-wrap">
        <img
          src={course.image}
          alt={course.title}
          className="course-card-image"
        />
        <span className="course-category-badge">{course.category}</span>
        {isEnrolled && <span className="course-enrolled-badge">Enrolled</span>}
      </div>

      <div className="course-card-body">
        <div className="course-card-top">
          <span className="course-rating">
            <Star size={14} fill="currentColor" />
            {course.rating}
          </span>
          <span className="course-duration">
            <Clock size={14} />
            {course.duration}
          </span>
        </div>

        <h3 className="course-card-title">{course.title}</h3>
        <p className="course-card-desc">{course.description}</p>

        <div className="course-card-footer">
          <span className="course-instructor">
            <User size={15} />
            {course.instructor}
          </span>
          <Link to={`/courses/${course.id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
