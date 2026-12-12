import { useContext } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { AppDataContext } from "./context/AppContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  const { theme } = useContext(AppDataContext);

  return (
    <div className={`app-wrapper ${theme}`}>
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <section className="page-section">
                <div className="container">
                  <div className="not-found-box">
                    <p className="not-found-code">404</p>
                    <h2>404 - Page Not Found</h2>
                    <p>
                      The page you are looking for does not exist or was moved.
                    </p>
                    <Link to="/" className="btn btn-primary">
                      Back to Home
                    </Link>
                  </div>
                </div>
              </section>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
