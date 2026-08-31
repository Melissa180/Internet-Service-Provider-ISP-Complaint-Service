import { Resend } from "resend";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { company, location, reason } = await request.json();

    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "melissayeanay@gmail.com",
      subject: "New ISP Complaint",
      text: `Company: ${company}\nLocation: ${location}\nReason: ${reason}`,
    });

    console.log("Resend result:", result);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}