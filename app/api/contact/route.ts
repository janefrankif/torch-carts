import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message, batchNumber } = await req.json();

    if (!email || !message) {
      return NextResponse.json(
        { success: false, error: 'Email and message are required fields.' },
        { status: 400 }
      );
    }

    const host = process.env.ZOHO_MAIL_HOST || 'smtp.zoho.com';
    const port = parseInt(process.env.ZOHO_MAIL_PORT || '465', 10);
    const user = process.env.ZOHO_MAIL_USER;
    const pass = process.env.ZOHO_MAIL_PASSWORD;
    const from = process.env.ZOHO_MAIL_FROM || `Torch Carts Support <${user || 'support@torchcarts.com'}>`;
    const to = process.env.ZOHO_MAIL_TO || 'support@torchcarts.com';

    console.log(`[Contact Form] Submission received from ${name} (${email})`);

    if (user && pass) {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user,
          pass,
        },
      });

      // Send inquiry to merchant team
      await transporter.sendMail({
        from,
        to,
        replyTo: email,
        subject: `[Torch Carts Contact] ${subject || 'New Customer Inquiry'}`,
        text: `Name: ${name}\nEmail: ${email}\nBatch Ref: ${batchNumber || 'N/A'}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; background-color: #0d0f12; color: #ffffff; padding: 25px; border-radius: 8px;">
            <h3 style="color: #f59e0b;">New Customer Inquiry - Torch Carts</h3>
            <p><strong>Name:</strong> ${name || 'N/A'}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Batch Ref / COA ID:</strong> ${batchNumber || 'N/A'}</p>
            <p><strong>Subject:</strong> ${subject || 'General Inquiry'}</p>
            <div style="background-color: #1f2937; padding: 15px; border-radius: 6px; margin-top: 15px; border-left: 4px solid #f59e0b;">
              <p style="margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
        `,
      });

      // Send automated confirmation receipt to customer
      await transporter.sendMail({
        from,
        to: email,
        subject: `We've received your message - Torch Carts Support`,
        text: `Hi ${name || 'Valued Customer'},\n\nThank you for contacting Torch Carts. Our support specialists have received your message regarding "${subject || 'General Inquiry'}" and will respond within 24 business hours.\n\nBest regards,\nTorch Carts Support Team`,
      });

      console.log(`[Zoho Mail SMTP] Contact email dispatched via Zoho Mail to ${to}`);
    } else {
      console.log(`[Zoho Mail SMTP Simulation] Credentials not configured. Simulated contact email from ${email}`);
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your message has been sent to Torch Carts Support. We will reply shortly.',
    });
  } catch (error: any) {
    console.error('[Contact Error]', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to send message.' },
      { status: 500 }
    );
  }
}
