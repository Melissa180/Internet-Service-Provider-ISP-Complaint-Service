"use client";
import { useState } from "react";

export default function filecomplaint() {
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/send-complaint", {
      method: "POST",
      body: JSON.stringify({ company, location, reason }),
    });
    alert("Complaint submitted!");
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white px-6 py-16 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-8">File a Complaint</h1>
      <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-4">
        <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company Name" className="p-3 rounded bg-gray-800 text-white border border-gray-700" required />
        <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" className="p-3 rounded bg-gray-800 text-white border border-gray-700" required />
        <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for Complaint" rows={5} className="p-3 rounded bg-gray-800 text-white border border-gray-700" required />
        <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded">Submit Complaint</button>
      </form>
    </main>
  );
}