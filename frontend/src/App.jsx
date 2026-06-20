import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Dashboard";
import About from "./pages/About";
import Features from "./pages/Feature"; // ✅ FIXED
import History from "./pages/History";

function App() {
  const isAuth = localStorage.getItem("isLoggedIn") === "true";

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/home"
          element={isAuth ? <Home /> : <Navigate to="/login" />}
        />

        <Route
          path="/about"
          element={isAuth ? <About /> : <Navigate to="/login" />}
        />

        <Route
          path="/features"
          element={isAuth ? <Features /> : <Navigate to="/login" />}
        />
        <Route
            path="/history"
            element={isAuth? <History />: <Navigate to="/login" />}
        />
        <Route path="/dashboard" element={<Navigate to="/home" />} />

        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;