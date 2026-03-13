import { createClient } from "next-sanity";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) {
  console.error(
    "\n❌ Error: SANITY_API_WRITE_TOKEN is missing from .env.local",
  );
  console.log("Please add it to your .env.local file to seed the database.");
  console.log(
    "You can create a token in your Sanity project settings (API tab -> Tokens).\n",
  );
  process.exit(1);
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2025-01-01",
  token: token, // needs write access
  useCdn: false,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, date, time, guests, occasion, requests } = body;

    await client.create({
      _type: "reservation",
      name,
      email,
      phone,
      date,
      time,
      guests,
      occasion,
      requests,
      status: "pending",
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: [process.env.EMAIL_USER, email],
      subject: `Reservation Confirmed: ${date} at ${time}`,
      html: `
        <div style="font-family: sans-serif; color: #333;">
          <h2 style="color: #c4a661;">Reservation Confirmation</h2>
          <p>Hello ${name},</p>
          <p>Your table reservation at <strong>Verdure Bistro</strong> has been received.</p>
          <hr />
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
          <p><strong>Guests:</strong> ${guests}</p>
          <p><strong>Occasion:</strong> ${occasion}</p>
          <p><strong>Special Requests:</strong> ${requests || "None"}</p>
          <hr />
          <p>We look forward to serving you!</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to reserve" }, { status: 500 });
  }
}
