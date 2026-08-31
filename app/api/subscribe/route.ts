import { Resend } from "resend";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "melissayeanay@gmail.com",
      subject: "New Newsletter Subscriber",
      text: `New subscriber: ${email}`,
    });

    console.log("Resend result:", result);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
