import { motion } from "framer-motion";

export default function Slider() {
  const slides = [
    { id: 1, label: "Template 1", color: "bg-blue-100" },
    { id: 2, label: "Template 2", color: "bg-purple-100" },
    { id: 3, label: "Template 3", color: "bg-green-100" },
  ];

  return (
    <motion.div
      className="lg:w-1/2 w-full p-8 flex items-center justify-center"
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Resume Builder Preview</h2>
        <div className="mt-6 flex space-x-4 overflow-x-auto">
          {slides.map((slide) => (
            <div
              key={slide.id}
              className={`${slide.color} min-w-[100px] h-56 rounded-lg flex items-center justify-center text-gray-600 font-medium`}
            >
              {slide.label}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}