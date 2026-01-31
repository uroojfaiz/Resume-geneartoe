import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaFileAlt, FaMagic } from "react-icons/fa";

export default function Home() {
  return (
    <section className="pt-24 min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 text-center lg:text-left"
        >
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold leading-tight">
            Build Your{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Professional Resume
            </span>{" "}
            in Minutes
          </h1>

          <p className="mt-6 text-gray-600 text-lg max-w-xl mx-auto lg:mx-0">
            Create ATS-friendly resumes with modern templates, AI suggestions,
            and one-click PDF downloads.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              to="/templates"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg"
            >
              <FaFileAlt />
              Create Resume
            </Link>

            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 border border-blue-600 text-blue-600 px-6 py-3 rounded-xl hover:bg-blue-50 transition"
            >
              <FaMagic />
              AI Assistant
            </Link>
          </div>
        </motion.div>

        {/* RIGHT PREVIEW CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:w-1/2 flex justify-center"
        >
          <div className="relative w-[280px] sm:w-[340px] md:w-[380px] bg-white rounded-2xl shadow-2xl p-6">

            <div className="h-5 w-32 bg-gray-200 rounded mb-4"></div>

            <div className="space-y-3">
              <div className="h-3 bg-gray-200 rounded"></div>
              <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              <div className="h-3 bg-gray-200 rounded w-4/6"></div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="h-3 bg-blue-200 rounded w-3/4"></div>
              <div className="h-3 bg-blue-200 rounded w-2/3"></div>
            </div>

            {/* FLOATING BADGE */}
            <span className="absolute -top-4 -right-4 bg-blue-600 text-white text-sm px-4 py-1 rounded-full shadow-lg">
              ATS Ready
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}