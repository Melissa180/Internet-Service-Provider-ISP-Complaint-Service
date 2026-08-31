"use client";
import { useState } from "react";

const serviceOptions = [
  "B2P",
  "Fiber",
  "TDD",
  "All",
  "Both B2P & Fiber",
  "Both TDD & P2P",
];

export default function Survey() {
  const [serviceType, setServiceType] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [telNo, setTelNo] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceType) {
      alert("Please select a service type.");
      return;
    }
    await fetch("/api/send-survey", {
      method: "POST",
      body: JSON.stringify({ serviceType, customerName, address, telNo }),
    });
    alert("Survey submitted!");
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white px-6 py-16 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-4">ISP Internet Survey</h1>
      <p className="text-gray-300 mb-8 max-w-md text-center">
        Tell us about the service you're interested in.
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span>Service Type</span>
          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setServiceType(option)}
                className={`px-4 py-2 rounded border ${
                  serviceType === option
                    ? "bg-orange-500 border-orange-500 text-white"
                    : "bg-gray-800 border-gray-700 text-gray-300 hover:border-orange-400"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-1">
          Customer Name
          <input
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="p-3 rounded bg-gray-800 text-white border border-gray-700"
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          Address
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="p-3 rounded bg-gray-800 text-white border border-gray-700"
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          Telephone Number
          <input
            value={telNo}
            onChange={(e) => setTelNo(e.target.value)}
            type="tel"
            className="p-3 rounded bg-gray-800 text-white border border-gray-700"
            required
          />
        </label>

        <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded">
          Submit Survey
        </button>
      </form>
    </main>
  );
}