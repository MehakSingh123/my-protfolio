import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    const data = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: ['mehakveersingh123@gmail.com'],
      subject: `New Connection: ${name}`,
      html: `
        <div style="background-color: #f9fafb; padding: 50px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; padding: 40px; border: 1px solid #e5e7eb; shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
            
            <h1 style="color: #111827; font-size: 24px; font-weight: 800; margin-bottom: 24px; letter-spacing: -0.025em;">
              New Message Received
            </h1>
            
            <hr style="border: 0; border-top: 1px solid #f3f4f6; margin-bottom: 24px;" />

            <div style="margin-bottom: 20px;">
              <p style="font-size: 12px; font-weight: 700; color: #6b7280; text-transform: uppercase; margin-bottom: 4px; letter-spacing: 0.05em;">Sender</p>
              <p style="font-size: 16px; color: #111827; margin: 0;">${name}</p>
            </div>

            <div style="margin-bottom: 20px;">
              <p style="font-size: 12px; font-weight: 700; color: #6b7280; text-transform: uppercase; margin-bottom: 4px; letter-spacing: 0.05em;">Email Address</p>
              <p style="font-size: 16px; color: #3b82f6; margin: 0; text-decoration: none;">${email}</p>
            </div>

            <div style="margin-bottom: 32px;">
              <p style="font-size: 12px; font-weight: 700; color: #6b7280; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.05em;">Message Content</p>
              <div style="background-color: #f3f4f6; padding: 20px; border-radius: 12px; color: #374151; line-height: 1.6; font-size: 15px;">
                ${message}
              </div>
            </div>

            <div style="text-align: center; border-top: 1px solid #f3f4f6; padding-top: 24px;">
              <p style="font-size: 12px; color: #9ca3af; margin: 0;">
                Sent from your Portfolio Website Portfolio
              </p>
            </div>

          </div>
        </div>
      `,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}