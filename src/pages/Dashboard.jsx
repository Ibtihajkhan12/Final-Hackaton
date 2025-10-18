import { useState } from "react";

export default function Dashboard() {
  const [reports, setReports] = useState([]);

  // Example: Add a report (you can call this when user uploads a report)
  const addReport = (report) => {
    setReports([report, ...reports]); // newest on top
    <ReportForm addReport={addReport} />

  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-700 mb-4">Welcome to HealthMate</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-2xl shadow">
          <h3 className="text-sm text-gray-500">Blood Pressure</h3>
          <div className="text-2xl font-bold">120/80</div>
        </div>
        <div className="p-4 bg-white rounded-2xl shadow">
          <h3 className="text-sm text-gray-500">Sugar</h3>
          <div className="text-2xl font-bold">5.6 mmol/L</div>
        </div>-
        <div className="p-4 bg-white rounded-2xl shadow">
          <h3 className="text-sm text-gray-500">Weight</h3>
          <div className="text-2xl font-bold">72 kg</div>
        </div>
      </div>

      <div className="mt-6 bg-white p-4 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Recent Reports</h3>
        {reports.length === 0 ? (
          <p className="text-sm text-gray-600">No reports yet. Upload to see AI summaries.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {reports.map((report, index) => (
              <li key={index} className="border p-2 rounded">
                <strong>{report.title}:</strong> {report.summary}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
