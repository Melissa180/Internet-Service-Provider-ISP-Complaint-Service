"use client";
import { useState } from "react";

export default function TrackStatus() {
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white px-4 sm:px-6 py-12 sm:py-16 flex flex-col items-center">
      <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
        Track Your Request
      </h1>
      <p className="text-gray-300 mb-8 max-w-md text-center text-sm sm:text-base">
        Enter your reference number to check the status of your complaint or service request.
      </p>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md flex flex-col sm:flex-row gap-3"
      >
        <input
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          placeholder="e.g. CMP-1023"
          className="flex-1 p-3 rounded bg-gray-800 text-white border border-gray-700"
          required
        />
        <button
          type="submit"
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded"
        >
          Check Status
        </button>
      </form>

      {submitted && (
        <div className="w-full max-w-md mt-8 p-6 bg-gray-800 rounded-lg text-center">
          <p className="text-gray-300">
            Thanks — we've received your reference number{" "}
            <span className="text-orange-400 font-semibold">{reference}</span>.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Our team will follow up with you directly by phone or email regarding
            the current status of your request.
          </p>
        </div>
      )}
    </main>
  );
}