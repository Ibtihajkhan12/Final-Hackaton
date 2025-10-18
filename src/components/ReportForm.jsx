function ReportForm({ addReport }) {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !summary) return;

    addReport({ title, summary });
    setTitle("");
    setSummary("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
      <input
        type="text"
        placeholder="Report Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 rounded"
      />
      <textarea
        placeholder="Report Summary"
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
        className="border p-2 rounded"
      />
      <button type="submit" className="bg-blue-700 text-white p-2 rounded mt-2">
        Add Report
      </button>
    </form>
  );
}
