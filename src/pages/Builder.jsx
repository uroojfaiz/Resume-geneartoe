import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import Swal from "sweetalert2";
import TemplateOne from "../templates/TemplateOne";
import TemplateTwo from "../templates/TemplateTwo";
import TemplateThree from "../templates/TemplateThree";

export default function Builder() {
  const templateRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    summary: "",
    skills: "",
    experience: [""],
    keywords: "",
  });

  const [selectedTemplate, setSelectedTemplate] = useState(1);

  // Handle input changes
  const handleChange = (e, index = null) => {
    const { name, value } = e.target;
    if (name === "experience") {
      const newExp = [...formData.experience];
      newExp[index] = value;
      setFormData({ ...formData, experience: newExp });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const addExperience = () => {
    setFormData({ ...formData, experience: [...formData.experience, ""] });
  };

  // ATS Checker
  const handleATS = () => {
    const content = `${formData.name} ${formData.role} ${formData.summary} ${formData.skills} ${formData.experience.join(" ")}`.toLowerCase();
    const keywords = formData.keywords.split(",").map(k => k.trim().toLowerCase());
    let score = 0;
    keywords.forEach((k) => {
      if (content.includes(k)) score += Math.floor(100 / keywords.length);
    });
    score = Math.min(score, 100);

    Swal.fire({
      title: "ATS Score",
      text: `Your resume ATS score is: ${score}/100`,
      icon: "info",
      confirmButtonText: "OK",
    });
  };

  // PDF Download
  const handleDownloadPDF = async () => {
    const element = templateRef.current;
    if (!element) {
      Swal.fire("Error", "Template not ready!", "error");
      return;
    }
    try {
      await new Promise((res) => setTimeout(res, 300));
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "pt", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${formData.name || "resume"}_Resume.pdf`);

      Swal.fire("Success!", "PDF downloaded successfully!", "success");
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to generate PDF", "error");
    }
  };

  // Render selected template
  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 1:
        return <TemplateOne data={formData} />;
      case 2:
        return <TemplateTwo data={formData} />;
      case 3:
        return <TemplateThree data={formData} />;
      default:
        return <TemplateOne data={formData} />;
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <h1 className="text-4xl font-bold text-gray-800 text-center">Resume Builder</h1>

      {/* Form Section */}
      <div className="bg-white p-6 rounded-2xl shadow-lg space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            name="role"
            placeholder="Role / Job Title"
            value={formData.role}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <textarea
          name="summary"
          placeholder="Summary"
          value={formData.summary}
          onChange={handleChange}
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          name="skills"
          placeholder="Skills (comma separated)"
          value={formData.skills}
          onChange={handleChange}
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
        />

        {/* Experience Section */}
        <div>
          <label className="font-semibold">Experience:</label>
          {formData.experience.map((exp, i) => (
            <input
              key={i}
              type="text"
              name="experience"
              placeholder={`Experience ${i + 1}`}
              value={exp}
              onChange={(e) => handleChange(e, i)}
              className="w-full p-3 border rounded-xl mt-1 focus:ring-2 focus:ring-blue-400"
            />
          ))}
          <button
            onClick={addExperience}
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Add Experience
          </button>
        </div>

        {/* ATS Keywords */}
        <input
          type="text"
          name="keywords"
          placeholder="ATS Keywords (comma separated)"
          value={formData.keywords}
          onChange={handleChange}
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
        />

        {/* Template Selection */}
        <div className="flex gap-3 mt-4 justify-center">
          {[1, 2, 3].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTemplate(t)}
              className={`px-4 py-2 rounded-xl border font-semibold transition ${
                selectedTemplate === t
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-blue-50"
              }`}
            >
              Template {t}
            </button>
          ))}
        </div>
      </div>

      {/* Template Preview */}
      <div
        ref={templateRef}
        className="bg-gray-50 p-6 rounded-2xl shadow-lg mt-6 overflow-hidden"
      >
        {renderTemplate()}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-4 justify-center flex-wrap">
        <button
          onClick={handleATS}
          className="px-6 py-3 rounded-xl bg-green-600 text-white hover:bg-green-700 transition"
        >
          Check ATS Score
        </button>
        <button
          onClick={handleDownloadPDF}
          className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}