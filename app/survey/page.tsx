"use client";

import { useState } from "react";
import PageIntro from "@/components/ui/PageIntro";
import Card from "@/components/ui/Card";
import Field from "@/components/ui/Field";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import ChipToggle from "@/components/ui/ChipToggle";
import { useSubmitState } from "@/hooks/useSubmitState";

const serviceOptions = ["P2P", "Fiber", "TDD", "All", "Both P2P & Fiber", "Both TDD & P2P"];
const EquipmentOptions = ["Mikrok", "Omada", "Unifi", "Nano-Station", "Other"];

export default function Survey() {
  const [serviceType, setServiceType] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [description, setDescription] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [telNo, setTelNo] = useState("");
  const { status, setStatus } = useSubmitState();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceType) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/send-survey", {
        method: "POST",
        body: JSON.stringify({
          serviceType,
          equipmentType,
          description,
          customerName,
          address,
          telNo,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setServiceType("");
      setEquipmentType("");
      setDescription("");
      setCustomerName("");
      setAddress("");
      setTelNo("");
    } catch (error) {
      console.error("Failed to submit survey:", error);
      setStatus("error");
    }
  };

  return (
    <main className="flex-1 w-full flex flex-col items-center p-6 py-16 bg-black text-white">
      <PageIntro title="ISP Internet Survey" description="Tell us about the service you're interested in." />

      <Card className="max-w-2xl">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {status === "success" && <Alert variant="success">Survey submitted! Thank you.</Alert>}
          {status === "error" && (
            <Alert variant="error">
              {serviceType ? "Something went wrong. Please try again." : "Please select a service type."}
            </Alert>
          )}

          <div className="flex flex-col gap-2 text-left">
            <span className="text-sm text-gray-300">Service Type</span>
            <div className="flex flex-wrap gap-2">
              {serviceOptions.map((option) => (
                <ChipToggle
                  key={option}
                  label={option}
                  selected={serviceType === option}
                  onSelect={() => setServiceType(option)}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 text-left">
            <span className="text-sm text-gray-300">Equipment</span>
            <div className="flex flex-wrap gap-2">
              {EquipmentOptions.map((option) => (
                <ChipToggle
                  key={option}
                  label={option}
                  selected={equipmentType === option}
                  onSelect={() => setEquipmentType(option)}
                />
              ))}
            </div>
          </div>

          <Field
            label="Type"
            value={equipmentType}
            onChange={(e) => setEquipmentType(e.target.value)}
            placeholder="RB951, TP-Link, M2/M5"
          />

          <Field
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder=" This device will be used as AP"
          />

          <Field
            label="Customer Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder=" Ivan Smith"
            required
          />
          <Field label="Address" value={address} onChange={(e) => setAddress(e.target.value)}
            placeholder="12th  Street" required />
          <Field
            label="Telephone Number"
            type="tel"
            value={telNo}
            onChange={(e) => setTelNo(e.target.value)}
            placeholder=" 0777 123 456"
            required
          />

          <Button type="submit" fullWidth disabled={status === "loading"}>
            {status === "loading" ? "Submitting..." : "Submit Survey"}
          </Button>
        </form>
      </Card>
    </main>
  );
}