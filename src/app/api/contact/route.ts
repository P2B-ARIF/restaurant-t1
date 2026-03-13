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
    const { name, email, subject, message } = body;

    await client.create({
      _type: "contact",
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    });

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: email,
      to: process.env.EMAIL_USER,
      subject: `New Inquiry: ${subject} from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #0A0A0A; padding: 20px; color: #FFFFFF;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #111111; border-top: 4px solid #C9A84C; padding: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.5);">
              <div style="text-align: left; margin-bottom: 40px;">
                <h2 style="margin: 0; color: #C9A84C; letter-spacing: 4px; font-weight: 300; text-transform: uppercase;">Quesabirria Los Primos</h2>
                <div style="height: 1px; width: 40px; background-color: rgba(201, 168, 76, 0.3); margin-top: 8px;"></div>
              </div>

              <div style="margin-bottom: 30px;">
                <p style="font-size: 12px; color: #A09880; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 5px;">New Guest Inquiry</p>
                <h3 style="margin: 0; font-size: 22px; color: #FFFFFF; font-weight: 400; letter-spacing: 1px;">${subject}</h3>
              </div>

              <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1A1A1A; width: 100px; font-size: 13px; color: #A09880; text-transform: uppercase; letter-spacing: 1px;">From</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1A1A1A; font-size: 15px; color: #FFFFFF;"><strong>${name}</strong> (${email})</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1A1A1A; font-size: 13px; color: #A09880; text-transform: uppercase; letter-spacing: 1px;">Date</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid #1A1A1A; font-size: 15px; color: #FFFFFF;">${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</td>
                </tr>
              </table>

              <div style="background-color: #161616; padding: 30px; border-radius: 4px; border-left: 3px solid #C9A84C;">
                <p style="margin: 0; line-height: 1.8; color: #FFFFFF; font-size: 15px; font-style: italic; opacity: 0.9;">"${message}"</p>
              </div>

              <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #1A1A1A; text-align: center; font-size: 11px; color: #5C5648; letter-spacing: 1px;">
                <p style="text-transform: uppercase;">&copy; ${new Date().getFullYear()} Verdure Luxury Restaurant. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error" }, { status: 500 });
  }
}
