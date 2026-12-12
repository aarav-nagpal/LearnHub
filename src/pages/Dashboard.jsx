import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Plus, Trash2, LogIn } from "lucide-react";
import { AppDataContext } from "../context/AppContext.jsx";
import CourseCard from "../components/CourseCard.jsx";

function Dashboard() {
  const { user, enrolledCourses } = useContext(AppDataContext);
  const navigate = useNavigate();

  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("learnhub_notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("learnhub_notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    async function fetchTips() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=3"
        );
        if (!response.ok) {
          throw new Error("Failed to load study tips.");
        }
        const data = await response.json();
        setTips(data);
      } catch (err) {
        setError(err.message || "Could not load study tips.");
      } finally {
        setLoading(false);
      }
    }

    fetchTips();
  }, []);

  function handleAddNote(e) {
    e.preventDefault();
    if (!noteText.trim()) {
      return;
    }
    const newNote = {
      id: Date.now(),
      text: noteText.trim(),
    };
    setNotes([...notes, newNote]);
    setNoteText("");
  }

  function handleDeleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  if (!user) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state">
            <h3>Please Login to View Your Dashboard</h3>
            <p>
              Sign in to see your enrolled courses and manage your personal
              study notes.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate("/login")}
            >
              <LogIn size={18} />
              Go to Login
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="dashboard-header">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <h1 className="section-title">Welcome, {user.name}</h1>
            <p className="section-subtitle">
              {user.email} — {enrolledCourses.length} Enrolled{" "}
              {enrolledCourses.length === 1 ? "Course" : "Courses"}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => navigate("/courses")}
          >
            <BookOpen size={16} />
            Browse More Courses
          </button>
        </div>

        {enrolledCourses.length > 0 ? (
          <div className="course-grid">
            {enrolledCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No Enrolled Courses Yet</h3>
            <p>Explore the course catalog and enroll in your first course.</p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => navigate("/courses")}
            >
              Explore Courses
            </button>
          </div>
        )}

        <div className="notes-section">
          <div className="section-header">
            <h2 className="section-title">My Study Notes</h2>
            <p className="section-subtitle">
              Quickly jot down reminders or key topics. Notes are saved locally.
            </p>
          </div>

          <div className="notes-card">
            <form className="notes-form" onSubmit={handleAddNote}>
              <input
                type="text"
                className="form-input"
                placeholder="Write a study note..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                <Plus size={18} />
                Add
              </button>
            </form>

            {notes.length > 0 ? (
              <ul className="notes-list">
                {notes.map((note) => (
                  <li key={note.id} className="note-item">
                    <span className="note-text">{note.text}</span>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleDeleteNote(note.id)}
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="section-subtitle">
                No study notes yet. Add your first note above!
              </p>
            )}
          </div>
        </div>

        <div className="tips-section">
          <div className="section-header">
            <h2 className="section-title">Daily Study Tips</h2>
            <p className="section-subtitle">
              Fresh reading tips fetched for your daily study routine.
            </p>
          </div>

          {loading ? (
            <p className="tips-status">Loading study tips...</p>
          ) : error ? (
            <p className="tips-error">{error}</p>
          ) : (
            <div className="tips-grid">
              {tips.map((tip) => (
                <div key={tip.id} className="tip-card">
                  <h3 className="tip-title">{tip.title}</h3>
                  <p className="tip-body">{tip.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
