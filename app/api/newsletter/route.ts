import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const host = process.env.ZOHO_MAIL_HOST || 'smtp.zoho.com';
    const port = parseInt(process.env.ZOHO_MAIL_PORT || '465', 10);
    const user = process.env.ZOHO_MAIL_USER;
    const pass = process.env.ZOHO_MAIL_PASSWORD;
    const from = process.env.ZOHO_MAIL_FROM || `Torch Carts <${user || 'orders@torchcarts.com'}>`;
    const to = process.env.ZOHO_MAIL_TO || email;

    // Log the request for verification
    console.log(`[Newsletter Signup] Email received: ${email}`);

    // If Zoho credentials are provided in env, attempt real SMTP transmission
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

      // Send welcome email to subscriber
      await transporter.sendMail({
        from,
        to: email,
        subject: 'Welcome to Torch Carts - 20% OFF Coupon Code: TORCH20',
        text: `Welcome to the Torch Carts VIP Club!\n\nUse code TORCH20 at checkout for 20% OFF your first order of premium THC-A, Delta-8 & Live Resin disposables.\n\nShop now: https://torchcarts.com`,
        html: `
          <div style="font-family: Arial, sans-serif; background-color: #0d0f12; color: #ffffff; padding: 30px; border-radius: 8px;">
            <h2 style="color: #f59e0b; font-size: 24px;">Welcome to Torch Carts VIP Club! ⚡</h2>
            <p style="font-size: 16px; color: #d1d5db;">Thank you for subscribing. You're now unlocked for exclusive product drops, lab COA releases, and VIP discounts.</p>
            <div style="background-color: #1f2937; padding: 20px; border-radius: 6px; border-left: 4px solid #f59e0b; margin: 20px 0;">
              <p style="margin: 0; font-size: 14px; color: #9ca3af; text-transform: uppercase; tracking: 1px;">Your Exclusive Welcome Promo Code:</p>
              <p style="margin: 5px 0 0 0; font-size: 28px; font-weight: bold; color: #f59e0b;">TORCH20</p>
            </div>
            <p style="color: #9ca3af; font-size: 14px;">100% Farm Bill Compliant | 3rd Party Lab Certified | 21+ Only</p>
          </div>
        `,
      });

      console.log(`[Zoho Mail SMTP] Successfully sent welcome email to ${email}`);
    } else {
      console.log(`[Zoho Mail SMTP Simulation] Credentials not set in env. Simulated newsletter email dispatch to ${email}`);
    }

    return NextResponse.json({
      success: true,
      message: 'Subscribed successfully! Check your email for your 20% OFF code: TORCH20',
    });
  } catch (error: any) {
    console.error('[Newsletter Error]', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to subscribe.' },
      { status: 500 }
    );
  }
}
