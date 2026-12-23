import { NextRequest, NextResponse } from 'next/server';
import {
  createZohoTransporter,
  escapeHtml,
  getZohoMailConfig,
  isValidEmail,
  stripHeaderBreaks,
} from '@/lib/mail';

export const runtime = 'nodejs';

function sanitizeText(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const { name, email, subject, message, batchNumber } = body as {
      name?: unknown;
      email?: unknown;
      subject?: unknown;
      message?: unknown;
      batchNumber?: unknown;
    };

    const cleanEmail = isValidEmail(email) ? email.trim() : '';
    const cleanMessage = sanitizeText(message, 4000);
    const cleanName = sanitizeText(name, 120) || 'Customer';
    const cleanSubject = stripHeaderBreaks(subject, 160) || 'New Customer Inquiry';
    const cleanBatch = sanitizeText(batchNumber, 80) || 'N/A';

    if (!cleanEmail || !cleanMessage) {
      return NextResponse.json(
        { success: false, error: 'A valid email address and message are required.' },
        { status: 400 }
      );
    }

    const mailConfig = getZohoMailConfig();

    if (mailConfig) {
      const transporter = createZohoTransporter(mailConfig);

      const [merchantResult, customerResult] = await Promise.allSettled([
        transporter.sendMail({
          from: mailConfig.from,
          to: mailConfig.siteEmail,
          replyTo: cleanEmail,
          subject: stripHeaderBreaks(`[Torch Carts Contact] ${cleanSubject}`),
          text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nOrder / Batch Ref: ${cleanBatch}\nSubject: ${cleanSubject}\n\nMessage:\n${cleanMessage}`,
          html: `
            <div style="font-family: Arial, sans-serif; background-color: #0d0f12; color: #ffffff; padding: 25px; border-radius: 8px; max-width: 600px;">
              <h3 style="color: #f59e0b; margin-top: 0;">New Customer Inquiry - Torch Carts</h3>
              <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
              <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
              <p><strong>Order # / Batch Ref:</strong> ${escapeHtml(cleanBatch)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>
              <div style="background-color: #1f2937; padding: 15px; border-radius: 6px; margin-top: 15px; border-left: 4px solid #f59e0b;">
                <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</p>
              </div>
            </div>
          `,
        }),
        transporter.sendMail({
          from: mailConfig.from,
          to: cleanEmail,
          replyTo: mailConfig.siteEmail,
          subject: `We've received your message - Torch Carts Support`,
          text: `Hi ${cleanName},\n\nThank you for contacting Torch Carts. Our support team has received your message regarding "${cleanSubject}" and will respond within 24 business hours.\n\nBest regards,\nTorch Carts Support Team`,
        }),
      ]);

      if (merchantResult.status === 'rejected') {
        console.error('[Zoho Mail SMTP] Failed to send contact notification:', merchantResult.reason);
        return NextResponse.json(
          { success: false, error: 'Unable to deliver your message right now. Please try again.' },
          { status: 500 }
        );
      }

      if (customerResult.status === 'rejected') {
        console.error('[Zoho Mail SMTP] Failed to send contact auto-reply:', customerResult.reason);
      } else {
        console.log('[Zoho Mail SMTP] Contact inquiry delivered to site inbox and customer.');
      }

      return NextResponse.json({
        success: true,
        emailMode: 'smtp',
        message: 'Thank you! Your message has been sent to Torch Carts Support. We will reply shortly.',
      });
    }

    console.log('[Zoho Mail SMTP Simulation] Credentials not set in env. Simulated contact email.');

    return NextResponse.json({
      success: true,
      emailMode: 'simulated',
      message: 'Thank you! Your message has been received by Torch Carts Support. We will reply shortly.',
    });
  } catch (error) {
    console.error('[Contact Error]', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send message. Please try again.' },
      { status: 500 }
    );
  }
}
