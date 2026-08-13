// backend/utils/sendEmail.js
import nodemailer from "nodemailer";

const sendEmail = async ({ name, email, subject, message }) => {

  // Create transporter using Gmail SMTP
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // Email that YOU receive in your inbox
  const mailToOwner = {
    from: `"KidneyCare AI Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    subject: `[KidneyCare AI] New Message: ${subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #0f2027, #0d3d3a); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
          <h1 style="color: #2dd4bf; margin: 0; font-size: 22px;">KidneyCare AI</h1>
          <p style="color: rgba(255,255,255,0.6); margin: 6px 0 0; font-size: 14px;">New Contact Form Message</p>
        </div>

        <!-- Body -->
        <div style="background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; border-top: none;">
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #6b7280; font-size: 13px; width: 100px;">Name</td>
              <td style="padding: 10px 0; color: #111827; font-weight: 600; font-size: 14px;">${name}</td>
            </tr>
            <tr style="border-top: 1px solid #e5e7eb;">
              <td style="padding: 10px 0; color: #6b7280; font-size: 13px;">Email</td>
              <td style="padding: 10px 0;">
                <a href="mailto:${email}" style="color: #0d9488; font-size: 14px;">${email}</a>
              </td>
            </tr>
            <tr style="border-top: 1px solid #e5e7eb;">
              <td style="padding: 10px 0; color: #6b7280; font-size: 13px;">Subject</td>
              <td style="padding: 10px 0; color: #111827; font-size: 14px;">${subject}</td>
            </tr>
          </table>

          <!-- Message box -->
          <div style="margin-top: 20px; background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 20px;">
            <p style="color: #6b7280; font-size: 12px; margin: 0 0 10px; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
            <p style="color: #111827; font-size: 14px; line-height: 1.7; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>

          <!-- Reply button -->
          <div style="text-align: center; margin-top: 24px;">
            <a href="mailto:${email}?subject=Re: ${subject}"
              style="display: inline-block; padding: 12px 28px; background: linear-gradient(135deg, #0d9488, #14b8a6); color: #fff; border-radius: 999px; text-decoration: none; font-size: 14px; font-weight: 600;">
              Reply to ${name}
            </a>
          </div>
        </div>

        <!-- Footer -->
        <div style="background: #f3f4f6; padding: 16px; border-radius: 0 0 12px 12px; text-align: center; border: 1px solid #e5e7eb; border-top: none;">
          <p style="color: #9ca3af; font-size: 12px; margin: 0;">
            KidneyCare AI — B.Tech Final Year Project
          </p>
        </div>
      </div>
    `,
  };

  // Auto-reply email sent TO the user who contacted you
  const mailToUser = {
    from: `"KidneyCare AI" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `We received your message — KidneyCare AI`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        
        <div style="background: linear-gradient(135deg, #0f2027, #0d3d3a); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
          <h1 style="color: #2dd4bf; margin: 0; font-size: 22px;">KidneyCare AI</h1>
        </div>

        <div style="background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
          <h2 style="color: #111827; font-size: 18px; margin: 0 0 12px;">Hi ${name} 👋</h2>
          <p style="color: #6b7280; font-size: 14px; line-height: 1.7; margin: 0 0 20px;">
            Thank you for reaching out! We have received your message and will get back to you as soon as possible.
          </p>
          
          <div style="background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px; margin-bottom: 20px;">
            <p style="color: #9ca3af; font-size: 11px; text-transform: uppercase; margin: 0 0 6px;">Your message</p>
            <p style="color: #374151; font-size: 13px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>

          <p style="color: #9ca3af; font-size: 12px; margin: 0; text-align: center;">
            KidneyCare AI — B.Tech Final Year Project<br>
            Aditya University Campus
          </p>
        </div>
      </div>
    `,
  };

  // Send both emails
  await transporter.sendMail(mailToOwner);
  await transporter.sendMail(mailToUser);
};

export default sendEmail;