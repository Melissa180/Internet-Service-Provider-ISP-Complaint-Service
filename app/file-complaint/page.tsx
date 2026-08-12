export default function FileComplaint() {
  return (
    <main className="min-h-screen bg-gray-900 text-white px-6 py-16 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-8">File a Complaint</h1>

      <form className="w-full max-w-md flex flex-col gap-4">
        <label className="flex flex-col gap-1">
          Company Name
          <input
            type="text"
            name="company"
            className="p-3 rounded bg-gray-800 text-white border border-gray-700"
            placeholder="e.g. Orange"
          />
        </label>

        <label className="flex flex-col gap-1">
          Location
          <input
            type="text"
            name="location"
            className="p-3 rounded bg-gray-800 text-white border border-gray-700"
            placeholder="e.g. Sinkor"
          />
        </label>

        <label className="flex flex-col gap-1">
          Reason for Complaint
          <textarea
            name="reason"
            rows={5}
            className="p-3 rounded bg-gray-800 text-white border border-gray-700"
            placeholder="Describe your issue here..."
          />
        </label>

        <button
          type="submit"
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded"
        >
          Submit Complaint
        </button>
      </form>
    </main>
  );
}