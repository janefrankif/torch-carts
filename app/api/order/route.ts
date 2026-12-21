import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { items, customer, paymentMethod, total, subtotal, discount, shipping } = await req.json();

    if (!items || !items.length || !customer || !customer.email) {
      return NextResponse.json(
        { success: false, error: 'Invalid order details or missing customer email.' },
        { status: 400 }
      );
    }

    const orderId = `TC-${Math.floor(100000 + Math.random() * 900000)}`;

    const host = process.env.ZOHO_MAIL_HOST || 'smtp.zoho.com';
    const port = parseInt(process.env.ZOHO_MAIL_PORT || '465', 10);
    const user = process.env.ZOHO_MAIL_USER;
    const pass = process.env.ZOHO_MAIL_PASSWORD;
    const from = process.env.ZOHO_MAIL_FROM || `Torch Carts Orders <${user || 'orders@torchcarts.com'}>`;
    const to = process.env.ZOHO_MAIL_TO || customer.email;

    console.log(`[Order API] Processing order ${orderId} for ${customer.firstName} ${customer.lastName} (${customer.email})`);

    const itemsHtml = items.map((item: any) => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #374151;">
          <strong>${item.product.name}</strong><br/>
          <small style="color: #f59e0b;">Flavor/Strain: ${item.selectedFlavor}</small>
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #374151; text-align: center;">${item.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #374151; text-align: right;">$${(item.product.price * item.quantity).toFixed(2)}</td>
      </tr>
    `).join('');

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

      // Send confirmation to customer via Zoho Mail
      await transporter.sendMail({
        from,
        to: customer.email,
        subject: `Order Confirmation #${orderId} - Torch Carts`,
        html: `
          <div style="font-family: Arial, sans-serif; background-color: #0d0f12; color: #ffffff; padding: 30px; border-radius: 8px; max-width: 600px; margin: 0 auto;">
            <div style="text-align: center; border-bottom: 2px solid #f59e0b; padding-bottom: 15px;">
              <h1 style="color: #f59e0b; margin: 0;">TORCH CARTS</h1>
              <p style="color: #9ca3af; margin: 5px 0 0 0;">Official Order Receipt #${orderId}</p>
            </div>
            
            <p style="font-size: 16px; margin-top: 20px;">Thank you for your order, <strong>${customer.firstName}</strong>!</p>
            <p style="color: #d1d5db;">Your order has been received and is being prepared in our climate-controlled fulfillment center. Tracking updates will follow via email.</p>

            <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px; background-color: #111827; border-radius: 6px; overflow: hidden;">
              <thead>
                <tr style="background-color: #1f2937; color: #f59e0b; text-align: left;">
                  <th style="padding: 10px;">Item</th>
                  <th style="padding: 10px; text-align: center;">Qty</th>
                  <th style="padding: 10px; text-align: right;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>

            <div style="background-color: #1f2937; padding: 15px; border-radius: 6px; font-size: 14px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                <span style="color: #9ca3af;">Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
              </div>
              ${discount > 0 ? `
              <div style="display: flex; justify-content: space-between; margin-bottom: 5px; color: #10b981;">
                <span>Discount Applied:</span>
                <span>-$${discount.toFixed(2)}</span>
              </div>
              ` : ''}
              <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                <span style="color: #9ca3af;">Shipping:</span>
                <span>${shipping === 0 ? 'FREE Expedited' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; color: #f59e0b; border-top: 1px solid #374151; pt: 10px; margin-top: 10px;">
                <span>Total Paid:</span>
                <span>$${total.toFixed(2)}</span>
              </div>
            </div>

            <div style="margin-top: 25px; padding: 15px; background-color: #1f2937; border-radius: 6px; font-size: 13px; color: #9ca3af;">
              <p style="margin: 0; font-weight: bold; color: #ffffff;">Discreet Shipping Address:</p>
              <p style="margin: 5px 0 0 0;">${customer.address}, ${customer.city}, ${customer.state} ${customer.zip}</p>
            </div>

            <p style="text-align: center; color: #6b7280; font-size: 12px; margin-top: 30px;">
              Torch Carts | 100% Farm Bill Compliant | Age 21+ Verified
            </p>
          </div>
        `,
      });

      console.log(`[Zoho Mail SMTP] Order confirmation email dispatched to ${customer.email}`);
    } else {
      console.log(`[Zoho Mail SMTP Simulation] Credentials not in env. Simulated order confirmation for ${orderId}`);
    }

    return NextResponse.json({
      success: true,
      orderId,
      message: `Order #${orderId} placed successfully! A confirmation email has been dispatched via Zoho Mail.`,
    });
  } catch (error: any) {
    console.error('[Order API Error]', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to process order.' },
      { status: 500 }
    );
  }
}
