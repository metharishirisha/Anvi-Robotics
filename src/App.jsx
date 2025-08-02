import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentEmail, setCurrentEmail] = useState("");

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (loggedIn && user) {
      setIsLoggedIn(true);
      setCurrentEmail(user.email);
    }
  }, []);

  const handleLogin = (email) => {
    setIsLoggedIn(true);
    setCurrentEmail(email);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Dashboard email={currentEmail} />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />
        <Route
          path="/signup"
          element={<Signup onSignupSuccess={handleLogin} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
