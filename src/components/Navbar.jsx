import { useState } from "react";
import { FaUser, FaBars } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import LoginSignupModal from "../pages/Login";

export default function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleCreateResume = () => {
    if (!isLoggedIn) {
      setShowModal(true);
    } else {
      navigate("/builder/1"); // open first template
    }
  };

  return (
    <>
      <nav className="bg-white shadow-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            ResumeBuilder
          </Link>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={handleCreateResume}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Create Resume
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1 border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition"
            >
              <FaUser />
              Login
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              <FaBars />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white shadow-md flex flex-col gap-2 p-4">
            <button
              onClick={handleCreateResume}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Create Resume
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1 border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition"
            >
              <FaUser />
              Login
            </button>
          </div>
        )}
      </nav>

      {/* Login/Signup Modal */}
      {showModal && (
        <LoginSignupModal
          closeModal={() => setShowModal(false)}
          setIsLoggedIn={setIsLoggedIn}
        />
      )}
    </>
  );
}