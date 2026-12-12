import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Sun,
  Moon,
  LogIn,
  LogOut,
  User,
  Menu,
  X,
} from "lucide-react";
import { AppDataContext } from "../context/AppContext.jsx";

function Navbar() {
  const { theme, toggleTheme, user, logout, enrolledCourses } =
    useContext(AppDataContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">
            <BookOpen size={20} />
          </span>
          <span>
            Learn<span className="brand-accent">Hub</span>
          </span>
        </Link>

        <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link
            to="/courses"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Courses
          </Link>
          <Link
            to="/dashboard"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
            {enrolledCourses.length > 0 && (
              <span className="nav-badge">{enrolledCourses.length}</span>
            )}
          </Link>
          <Link
            to="/contact"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="btn-icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {user ? (
            <>
              <span className="user-pill">
                <User size={15} />
                {user.name}
              </span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={logout}
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              <LogIn size={16} />
              Login
            </Link>
          )}

          <button
            type="button"
            className="btn-icon mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
