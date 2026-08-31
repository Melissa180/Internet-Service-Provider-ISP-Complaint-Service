"use client";

import { useId, useState } from "react";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import { useSubmitState } from "@/hooks/useSubmitState";

export default function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const { status, setStatus } = useSubmitState();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setEmail("");
    } catch (error) {
      console.error("Failed to subscribe:", error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xs flex flex-col gap-3">
      {status === "success" && <Alert variant="success">You&apos;re subscribed!</Alert>}
      {status === "error" && <Alert variant="error">Something went wrong. Please try again.</Alert>}

      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <input
        id={id}
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email address"
        className="w-full p-3 rounded bg-white/10 text-white placeholder:text-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-orange-500"
      />
      <Button type="submit" fullWidth disabled={status === "loading"} className="uppercase tracking-wide text-sm">
        {status === "loading" ? "Joining..." : "Join the Newsletter"}
      </Button>
    </form>
  );
}
