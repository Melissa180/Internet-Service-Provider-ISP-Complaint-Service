"use client";

import { useState } from "react";
import PageIntro from "@/components/ui/PageIntro";
import Card from "@/components/ui/Card";
import Field from "@/components/ui/Field";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import { useSubmitState } from "@/hooks/useSubmitState";

export default function ReportHistory() {
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [reason, setReason] = useState("");
  const { status, setStatus } = useSubmitState();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/send-complaint", {
        method: "POST",
        body: JSON.stringify({ company, location, reason }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setCompany("");
      setLocation("");
      setReason("");
    } catch (error) {
      console.error("Failed to submit report:", error);
      setStatus("error");
    }
  };

  return (
    <main className="flex-1 w-full flex flex-col items-center px-6 py-16">
      <PageIntro
        title="Report History"
        description="Submit a report on a past or ongoing issue with your service."
      />

      <Card className="max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {status === "success" && <Alert variant="success">Report submitted!</Alert>}
          {status === "error" && <Alert variant="error">Something went wrong. Please try again.</Alert>}

          <Field
            label="Company"
            placeholder="e.g. Orange"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
          <Field
            label="Location"
            placeholder="e.g. Sinkor"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
          <Field
            label="Reason for Complaint"
            multiline
            rows={5}
            placeholder="Describe your issue here..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          />

          <Button type="submit" fullWidth disabled={status === "loading"}>
            {status === "loading" ? "Submitting..." : "Submit Complaint"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
