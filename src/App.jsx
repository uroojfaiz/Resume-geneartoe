import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Templates from "./pages/Templates";
import Builder from "./pages/Builder";
import { motion } from "framer-motion";
import './App.css'

// Hero Section Component
function HeroSection({ isLoggedIn }) {
  const navigate = useNavigate();

  const handleCreateResume = () => {
    if (!isLoggedIn) {
      alert("Please login to create a resume!");
    } else {
      navigate("/builder/1");
    }
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Left Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
          >
            Build Your Resume <br /> <span className="text-yellow-400">Effortlessly</span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-200 mb-8"
          >
            Create professional, ATS-friendly resumes in minutes with beautiful templates and real-time editing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <button
              onClick={handleCreateResume}
              className="px-6 py-3 rounded-xl bg-yellow-400 text-gray-900 font-bold hover:bg-yellow-300 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              Create Resume
            </button>
            <button
              onClick={() => navigate("/templates")}
              className="px-6 py-3 rounded-xl border-2 border-white text-white font-bold hover:bg-white hover:text-blue-600 transition transform hover:-translate-y-1"
            >
              Explore Templates
            </button>
          </motion.div>
        </div>

        {/* Right Hero Image */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex-1"
        >
          <img
            src="https://via.placeholder.com/500x450/ffffff/60a5fa?text=Resume+Builder"
            alt="Hero Illustration"
            className="rounded-3xl shadow-2xl w-full"
          />
        </motion.div>
      </div>

      {/* Decorative Circles / Shapes */}
      <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute top-10 right-0 w-40 h-40 bg-white rounded-full opacity-10 animate-pulse"></div>
    </div>
  );
}

// App Component
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      {/* Navbar */}
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HeroSection isLoggedIn={isLoggedIn} />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/builder/:id" element={<Builder />} />
      </Routes>
    </BrowserRouter>
  );
}