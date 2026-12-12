import { createContext, useState, useEffect } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AppDataContext = createContext();

function AppContext(props) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("learnhub_theme") || "light";
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("learnhub_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [enrolledCourses, setEnrolledCourses] = useState(() => {
    const savedCourses = localStorage.getItem("learnhub_enrolled");
    return savedCourses ? JSON.parse(savedCourses) : [];
  });

  useEffect(() => {
    localStorage.setItem("learnhub_theme", theme);
  }, [theme]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("learnhub_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("learnhub_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("learnhub_enrolled", JSON.stringify(enrolledCourses));
  }, [enrolledCourses]);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  function login(name, email) {
    setUser({ name, email });
  }

  function logout() {
    setUser(null);
  }

  function enrollCourse(course) {
    const alreadyEnrolled = enrolledCourses.some((item) => item.id === course.id);
    if (!alreadyEnrolled) {
      setEnrolledCourses([...enrolledCourses, course]);
    }
  }

  return (
    <AppDataContext.Provider
      value={{
        theme,
        toggleTheme,
        user,
        login,
        logout,
        enrolledCourses,
        enrollCourse,
      }}
    >
      {props.children}
    </AppDataContext.Provider>
  );
}

export default AppContext;
