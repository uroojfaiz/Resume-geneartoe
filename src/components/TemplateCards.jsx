import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function TemplateCard({ title, id }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white shadow-lg rounded-xl p-6 cursor-pointer"
      onClick={() => navigate(`/builder/${id}`)}
    >
      <div className="h-40 bg-gray-200 rounded mb-4"></div>
      <h2 className="font-semibold">{title}</h2>
    </motion.div>
  );
}