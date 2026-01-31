import { motion } from "framer-motion";

export default function Preview() {
  return (
    <motion.div
      className="lg:w-1/2 w-full p-8 flex items-center justify-center"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-6 flex flex-col items-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Live Preview</h2>
        <div className="w-full h-56 bg-gray-100 rounded-lg flex items-center justify-center">
          <span className="text-gray-400">Animated Preview Here</span>
        </div>
      </div>
    </motion.div>
  );
}