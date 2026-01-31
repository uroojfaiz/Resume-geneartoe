export default function TemplateOnePreview() {
  return (
    <div className="w-full h-full bg-white border border-gray-200 rounded-xl shadow-md p-6 flex flex-col justify-start gap-4 text-gray-700 font-medium">
      {/* Header */}
      <div className="border-b border-gray-200 pb-2">
        <h2 className="text-2xl font-bold">John Doe</h2>
        <p className="text-blue-600 font-semibold">Frontend Developer</p>
      </div>

      {/* Summary */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Summary</h3>
        <p className="text-gray-600 text-sm">
          Skilled in React, TailwindCSS, and modern frontend technologies. Passionate about building responsive and user-friendly web applications.
        </p>
      </div>

      {/* Experience */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Experience</h3>
        <ul className="list-disc list-inside text-gray-600 text-sm">
          <li>Frontend Developer at XYZ Corp (2022-2025)</li>
          <li>Intern at ABC Solutions (2021-2022)</li>
        </ul>
      </div>

      {/* Skills */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Skills</h3>
        <p className="text-gray-600 text-sm">React, TailwindCSS, JavaScript, HTML, CSS</p>
      </div>
    </div>
  );
}