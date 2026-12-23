import { NextRequest, NextResponse } from 'next/server';
import {
  createZohoTransporter,
  escapeHtml,
  getZohoMailConfig,
  isValidEmail,
  stripHeaderBreaks,
} from '@/lib/mail';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const email = body && typeof body === 'object' ? (body as { email?: unknown }).email : undefined;

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim();
    const mailConfig = getZohoMailConfig();

    if (mailConfig) {
      const transporter = createZohoTransporter(mailConfig);

      const [merchantResult, subscriberResult] = await Promise.allSettled([
        transporter.sendMail({
          from: mailConfig.from,
          to: mailConfig.siteEmail,
          replyTo: cleanEmail,
          subject: stripHeaderBreaks(`[Torch Carts Newsletter] New Subscriber: ${cleanEmail}`),
          text: `A new subscriber joined the Torch Carts newsletter.\n\nEmail: ${cleanEmail}`,
          html: `
            <div style="font-family: Arial, sans-serif; background-color: #0d0f12; color: #ffffff; padding: 25px; border-radius: 8px; max-width: 600px;">
              <h3 style="color: #f59e0b; margin-top: 0;">New Newsletter Subscriber</h3>
              <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
              <p style="color: #9ca3af; font-size: 13px; margin-bottom: 0;">Source: Torch Carts Website Footer</p>
            </div>
          `,
        }),
        transporter.sendMail({
          from: mailConfig.from,
          to: cleanEmail,
          replyTo: mailConfig.siteEmail,
          subject: 'Welcome to Torch Carts - 20% OFF Coupon Code: TORCH20',
          text: `Welcome to the Torch Carts VIP Club!\n\nUse code TORCH20 at checkout for 20% OFF your first order of premium THC-A, Delta-8 & Live Resin disposables.\n\nShop now: https://torchcarts.com`,
          html: `
            <div style="font-family: Arial, sans-serif; background-color: #0d0f12; color: #ffffff; padding: 30px; border-radius: 8px;">
              <h2 style="color: #f59e0b; font-size: 24px;">Welcome to Torch Carts VIP Club!</h2>
              <p style="font-size: 16px; color: #d1d5db;">Thank you for subscribing. You're now unlocked for exclusive product drops, lab COA releases, and VIP discounts.</p>
              <div style="background-color: #1f2937; padding: 20px; border-radius: 6px; border-left: 4px solid #f59e0b; margin: 20px 0;">
                <p style="margin: 0; font-size: 14px; color: #9ca3af; text-transform: uppercase; letter-spacing: 1px;">Your Exclusive Welcome Promo Code:</p>
                <p style="margin: 5px 0 0 0; font-size: 28px; font-weight: bold; color: #f59e0b;">TORCH20</p>
              </div>
              <p style="color: #9ca3af; font-size: 14px;">100% Farm Bill Compliant | 3rd Party Lab Certified | 21+ Only</p>
            </div>
          `,
        }),
      ]);

      if (merchantResult.status === 'rejected') {
        console.error('[Zoho Mail SMTP] Failed to send newsletter notification:', merchantResult.reason);
        return NextResponse.json(
          { success: false, error: 'Unable to complete subscription right now. Please try again.' },
          { status: 500 }
        );
      }

      if (subscriberResult.status === 'rejected') {
        console.error('[Zoho Mail SMTP] Failed to send newsletter welcome email:', subscriberResult.reason);
      } else {
        console.log('[Zoho Mail SMTP] Newsletter notification and welcome email sent.');
      }

      return NextResponse.json({
        success: true,
        emailMode: 'smtp',
        message: 'Subscribed successfully! Check your email for your 20% OFF code: TORCH20',
      });
    }

    console.log('[Zoho Mail SMTP Simulation] Credentials not set in env. Simulated newsletter email.');

    return NextResponse.json({
      success: true,
      emailMode: 'simulated',
      message: 'Subscribed successfully! Use code TORCH20 for 20% OFF your first order.',
    });
  } catch (error) {
    console.error('[Newsletter Error]', error);
    return NextResponse.json(
      { success: false, error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    );
  }
}
