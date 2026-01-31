import { useEffect, useState } from "react";

export default function AIHelper({ formData }) {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const newSuggestions = [];

    // Simple keyword-based suggestions
    if (formData.summary && !formData.summary.includes("achieved")) {
      newSuggestions.push("Try including action words like 'achieved', 'led', 'developed'.");
    }

    if (formData.skills && !formData.skills.includes("React")) {
      newSuggestions.push("Consider adding popular skills like 'React' to improve ATS score.");
    }

    if (formData.role && formData.role.length < 5) {
      newSuggestions.push("Add a more descriptive job title.");
    }

    setSuggestions(newSuggestions);
  }, [formData]);

  if (suggestions.length === 0) return null;

  return (
    <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
      <h3 className="font-semibold text-yellow-700 mb-2">AI Suggestions:</h3>
      <ul className="list-disc list-inside text-yellow-800 text-sm">
        {suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}