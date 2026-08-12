 import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { company, location, reason } = await request.json();

  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "melissayyeanay@gmail.com",
    subject: "New ISP Complaint",
    text: `Company: ${company}\nLocation: ${location}\nReason: ${reason}`,
  });

  return NextResponse.json({ success: true });
}