import { motion } from "framer-motion";
import { FaPlus, FaFilePdf, FaEdit, FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import jsPDF from "jspdf";

// Import template images
import Template1Img from "../assets/tem1.png";
import Template2Img from "../assets/tem2.png";
import Template3Img from "../assets/tem3.jpeg";

export default function Dashboard() {
  const navigate = useNavigate();

  const resumes = [
    {
      id: 1,
      title: "Frontend Developer Resume",
      updated: "2 days ago",
      template: 1,
      name: "John Doe",
      role: "Frontend Developer",
      summary: "Skilled in React, TailwindCSS, modern frontend technologies.",
      skills: "React, TailwindCSS, JS, HTML, CSS",
      experience: [
        "Frontend Developer at XYZ Corp (2022-2025)",
        "Intern at ABC Solutions (2021-2022)",
      ],
      image: Template1Img,
    },
    {
      id: 2,
      title: "UI/UX Designer Resume",
      updated: "5 days ago",
      template: 2,
      name: "Jane Smith",
      role: "UI/UX Designer",
      summary: "Creative UI/UX designer experienced in Figma, Sketch.",
      skills: "Figma, Adobe XD, Sketch, Prototyping",
      experience: ["UI Designer at Creative Studio (2021-2025)"],
      image: Template2Img,
    },
    {
      id: 3,
      title: "Project Manager Resume",
      updated: "1 week ago",
      template: 3,
      name: "Michael Johnson",
      role: "Project Manager",
      summary: "Experienced Project Manager with Agile methodologies.",
      skills: "Agile, Scrum, Team Leadership, Project Planning",
      experience: ["Project Manager at Global Corp (2019-2025)"],
      image: Template3Img,
    },
  ];

  // PDF Download Function
  const handlePDF = (resume) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text(resume.title, 20, 20);
    doc.setFontSize(14);
    doc.text(`Name: ${resume.name}`, 20, 40);
    doc.text(`Role: ${resume.role}`, 20, 50);
    doc.text(`Summary: ${resume.summary}`, 20, 60);
    doc.text(`Skills: ${resume.skills}`, 20, 70);
    resume.experience.forEach((exp, i) => {
      doc.text(`Experience ${i + 1}: ${exp}`, 20, 80 + i * 10);
    });
    doc.save(`${resume.name}_Resume.pdf`);
    Swal.fire("Success!", "PDF downloaded successfully.", "success");
  };

  // Mock ATS Checker Function
  const handleATS = (resume) => {
    // simple mock score based on content length
    const score = Math.min(100, Math.floor(resume.summary.length * 5));
    Swal.fire({
      title: "ATS Score",
      text: `${resume.name}'s resume ATS Score: ${score}/100`,
      icon: "info",
      confirmButtonText: "OK",
    });
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 px-4 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 mt-1">Your Resume Collection</p>
        </div>
        <button
          onClick={() => navigate("/builder/1")}
          className="mt-4 md:mt-0 flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition shadow"
        >
          <FaPlus />
          Create New Resume
        </button>
      </div>

      {/* RESUME CARDS */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resumes.map((resume) => (
          <motion.div
            key={resume.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-transform duration-300"
          >
            {/* Image */}
            <div className="h-60 overflow-hidden relative">
              <img
                src={resume.image}
                alt={resume.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/40 to-transparent"></div>
              <h3 className="absolute bottom-3 left-3 text-white font-bold text-lg drop-shadow">
                {resume.title}
              </h3>
            </div>

            {/* Content */}
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <p className="text-gray-700 font-semibold">{resume.name}</p>
                <p className="text-gray-500 text-sm">{resume.role}</p>
                <p className="text-gray-600 text-sm mt-2">{resume.summary}</p>
                <p className="text-gray-700 font-semibold mt-2">Skills:</p>
                <p className="text-gray-600 text-sm">{resume.skills}</p>
                <p className="text-gray-700 font-semibold mt-2">Experience:</p>
                <ul className="list-disc list-inside text-gray-600 text-sm">
                  {resume.experience.map((exp, i) => (
                    <li key={i}>{exp}</li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => navigate(`/builder/${resume.template}`)}
                  className="flex-1 flex items-center justify-center gap-2 border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition"
                >
                  <FaEdit />
                  Edit
                </button>

                <button
                  onClick={() => handlePDF(resume)}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  <FaFilePdf />
                  PDF
                </button>

                <button
                  onClick={() => handleATS(resume)}
                  className="flex-1 flex items-center justify-center gap-2 border border-green-600 text-green-600 py-2 rounded-lg hover:bg-green-50 transition"
                >
                  <FaCheckCircle />
                  ATS
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}