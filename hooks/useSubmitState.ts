"use client";

import { useState } from "react";

export type SubmitStatus = "idle" | "loading" | "success" | "error";

export function useSubmitState() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  return { status, setStatus };
}
