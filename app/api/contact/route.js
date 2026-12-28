import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Every enquiry from the website goes to this address.
const SEND_TO = "info@hiphipvideos.com";

// Text typed by a visitor is made safe before it goes into the email.
const safe = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

const text = (value, limit = 200) =>
  typeof value === "string" ? value.trim().slice(0, limit) : "";
const line = (value, limit) => text(value, limit).replace(/\s+/g, " ");

const isEmail = (value) => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(value);
const isPhone = (value) =>
  /^[+\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7;

const problem = (message) =>
  NextResponse.json({ success: false, message }, { status: 400 });

/* Two forms use this: the short one on the home page (name, and one box for
   phone or email) and the full one on the Quote page. */
export async function POST(request) {
  try {
    const data = await request.json();

    const contact = line(data.contact);
    const name =
      line(data.name) || `${line(data.firstName)} ${line(data.lastName)}`.trim();
    const email = line(data.email) || (isEmail(contact) ? contact : "");
    const phone = line(data.phone) || (isPhone(contact) ? contact : "");
    const projectType = line(data.projectType);
    const industry = line(data.industry);
    const budget = line(data.budget);
    const meetingTime = line(data.meetingTime);
    const message = text(data.message, 5000);

    if (!name || !projectType || !message) {
      return problem("Please fill in all the boxes.");
    }
    if (email ? !isEmail(email) : !phone) {
      return problem("Please check your phone number or email.");
    }

    // GoDaddy SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtpout.secureserver.net",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER || SEND_TO,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Send email
    await transporter.sendMail({
      from: `"HipHipVideos Website" <${process.env.SMTP_USER || SEND_TO}>`,
      to: SEND_TO,
      replyTo: email || undefined,

      subject: `${meetingTime ? "Meeting Request" : "New Video Project Enquiry"} - ${name}`,

      text: `
NEW VIDEO PROJECT ENQUIRY

Name: ${name}
Email: ${email || "Not provided"}
Phone: ${phone || "Not provided"}

${meetingTime ? `Wants a meeting: ${meetingTime}\n` : ""}Project Type: ${projectType}
Industry: ${industry || "Not provided"}
Budget: ${budget || "Not provided"}

Message:
${message}
      `,

      html: `
        <div style="font-family: Arial, sans-serif; max-width: 700px; margin: auto;">

          <div style="background:#000; padding:25px; text-align:center;">
            <h1 style="color:#CCFF00; margin:0;">
              NEW VIDEO PROJECT ENQUIRY
            </h1>
          </div>

          <div style="padding:30px; border:1px solid #ddd;">

            <h2>Customer Details</h2>

            <p>
              <strong>Name:</strong><br>
              ${safe(name)}
            </p>

            <p>
              <strong>Email:</strong><br>
              ${safe(email || "Not provided")}
            </p>

            <p>
              <strong>Phone:</strong><br>
              ${safe(phone || "Not provided")}
            </p>

            ${
              meetingTime
                ? `<p><strong>Wants a meeting:</strong><br>${safe(meetingTime)}</p>`
                : ""
            }

            <hr>

            <p>
              <strong>Project Type:</strong><br>
              ${safe(projectType)}
            </p>

            <p>
              <strong>Industry:</strong><br>
              ${safe(industry || "Not provided")}
            </p>

            <p>
              <strong>Estimated Budget:</strong><br>
              ${safe(budget || "Not provided")}
            </p>

            <hr>

            <h3>Project Requirements</h3>

            <p style="white-space:pre-line;">
              ${safe(message)}
            </p>

          </div>

          <div style="background:#f5f5f5; padding:15px; text-align:center;">
            Submitted from HipHipVideos website
          </div>

        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been sent successfully!",
    });
  } catch (error) {
    console.error("CONTACT FORM ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Email sending failed",
      },
      { status: 500 },
    );
  }
}
