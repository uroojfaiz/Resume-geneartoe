export default function TemplateTwoPreview() {
  return (
    <div className="w-full h-full bg-white border border-gray-200 rounded-xl shadow-md p-6 flex flex-col justify-start gap-4 text-gray-700 font-medium">
      {/* Header */}
      <div className="border-b border-gray-200 pb-2">
        <h2 className="text-2xl font-bold">Jane Smith</h2>
        <p className="text-purple-600 font-semibold">UI/UX Designer</p>
      </div>

      {/* Summary */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Summary</h3>
        <p className="text-gray-600 text-sm">
          Creative UI/UX designer experienced in Figma, Sketch, and prototyping. Focused on designing intuitive and beautiful interfaces.
        </p>
      </div>

      {/* Experience */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Experience</h3>
        <ul className="list-disc list-inside text-gray-600 text-sm">
          <li>UI Designer at Creative Studio (2021-2025)</li>
          <li>Intern at Design Hub (2020-2021)</li>
        </ul>
      </div>

      {/* Skills */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Skills</h3>
        <p className="text-gray-600 text-sm">Figma, Adobe XD, Sketch, Prototyping, User Research</p>
      </div>
    </div>
  );
}