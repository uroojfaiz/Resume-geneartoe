export default function TemplateThreePreview() {
  return (
    <div className="w-full h-full bg-white border border-gray-200 rounded-xl shadow-md p-6 flex flex-col justify-start gap-4 text-gray-700 font-medium">
      {/* Header */}
      <div className="border-b border-gray-200 pb-2">
        <h2 className="text-2xl font-bold">Michael Johnson</h2>
        <p className="text-green-600 font-semibold">Project Manager</p>
      </div>

      {/* Summary */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Summary</h3>
        <p className="text-gray-600 text-sm">
          Experienced Project Manager with expertise in Agile methodologies, team leadership, and successful project delivery.
        </p>
      </div>

      {/* Experience */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Experience</h3>
        <ul className="list-disc list-inside text-gray-600 text-sm">
          <li>Project Manager at Global Corp (2019-2025)</li>
          <li>Assistant Manager at Tech Solutions (2017-2019)</li>
        </ul>
      </div>

      {/* Skills */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">Skills</h3>
        <p className="text-gray-600 text-sm">Agile, Scrum, Team Leadership, Project Planning</p>
      </div>
    </div>
  );
}