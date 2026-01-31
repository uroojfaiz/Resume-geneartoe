import { useNavigate } from "react-router-dom";
import TemplateOne from "../templates/TemplateOne";
import TemplateTwo from "../templates/TemplateTwo";
import TemplateThree from "../templates/TemplateThree";

export default function Templates() {
  const navigate = useNavigate();

  const templates = [
    {
      id: 1,
      name: "Template One",
      component: <TemplateOne data={{ name: "John Doe", role: "Frontend Developer", summary: "Creative developer.", skills: "React, CSS, JS" }} />
    },
    {
      id: 2,
      name: "Template Two",
      component: <TemplateTwo data={{ name: "Jane Doe", role: "UI Designer", summary: "Designs awesome interfaces.", skills: "Figma, CSS, HTML" }} />
    },
    {
      id: 3,
      name: "Template Three",
      component: <TemplateThree data={{ name: "Jane Doe", role: "UI Designer", summary: "Designs awesome interfaces.", skills: "Figma, CSS, HTML" }} />
    },
    // Add more templates if needed
  ];

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Choose Your Template</h1>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((t) => (
            <li
              key={t.id}
              className="bg-white shadow-lg rounded-xl p-4 flex flex-col items-center hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => navigate(`/builder/${t.id}`)}
            >
              {/* Live Preview */}
              <div className="w-full mb-2">
                {t.component}
              </div>
              <p className="mt-2 font-medium text-center text-gray-700">{t.name}</p>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}