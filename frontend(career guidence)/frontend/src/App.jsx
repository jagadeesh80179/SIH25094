import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Querys from "./pages/Home/Querys";   // ✅ your chat page
import QuizPage from "./pages/QuizPage";   // ✅ new quiz page

const Home = () => (
  <div className="flex flex-col items-center justify-center min-h-screen">
    <h1 className="text-3xl font-bold mb-4">Welcome to My Website</h1>
    <Link to="/signup" className="bg-blue-500 text-white px-4 py-2 rounded-lg m-2">
      Go to Sign Up
    </Link>
    <Link to="/login" className="bg-blue-500 text-white px-4 py-2 rounded-lg m-2">
      Go to Login
    </Link>
    <Link to="/querys" className="bg-blue-500 text-white px-4 py-2 rounded-lg m-2">
      Go to Querys
    </Link>
    <Link to="/quiz" className="bg-green-500 text-white px-4 py-2 rounded-lg m-2">
      Go to Quiz
    </Link>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/querys" element={<Querys />} />   {/* Chat page */}
        <Route path="/quiz" element={<QuizPage />} />   {/* Quiz page */}
      </Routes>
    </Router>
  );
}

export default App;
