import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  createZohoTransporter,
  escapeHtml,
  formatCurrency,
  getZohoMailConfig,
  isValidEmail,
  stripHeaderBreaks,
} from '@/lib/mail';
import { PRODUCTS } from '@/lib/products';
import {
  FLAT_SHIPPING_RATE,
  FREE_SHIPPING_THRESHOLD,
  MINIMUM_ORDER_AMOUNT,
  VALID_COUPON_CODE,
  VALID_COUPON_DISCOUNT_RATE,
} from '@/lib/order-constants';

export const runtime = 'nodejs';

const PRODUCT_BY_ID = new Map(PRODUCTS.map((product) => [product.id, product]));
const PRODUCT_BY_SLUG = new Map(PRODUCTS.map((product) => [product.slug, product]));

interface OrderItemInput {
  product?: {
    id?: unknown;
    slug?: unknown;
  };
  selectedFlavor?: unknown;
  quantity?: unknown;
}

interface OrderCustomerInput {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  phone?: unknown;
  address?: unknown;
  apartment?: unknown;
  city?: unknown;
  state?: unknown;
  zip?: unknown;
  notes?: unknown;
}

function sanitizeText(value: unknown, maxLength = 300): string {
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

    const { items, customer, paymentMethod, couponCode } = body as {
      items?: unknown;
      customer?: OrderCustomerInput;
      paymentMethod?: unknown;
      couponCode?: unknown;
    };

    if (!Array.isArray(items) || items.length === 0 || items.length > 100) {
      return NextResponse.json(
        { success: false, error: 'Order must include at least one item.' },
        { status: 400 }
      );
    }

    if (!customer || typeof customer !== 'object' || !isValidEmail(customer.email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid order details or missing customer email.' },
        { status: 400 }
      );
    }

    const normalizedItems: Array<{
      name: string;
      flavor: string;
      unitPrice: number;
      quantity: number;
      lineTotal: number;
    }> = [];

    for (const rawItem of items as OrderItemInput[]) {
      const productId = sanitizeText(rawItem?.product?.id, 120);
      const productSlug = sanitizeText(rawItem?.product?.slug, 160);
      const catalogProduct =
        (productId ? PRODUCT_BY_ID.get(productId) : undefined) ??
        (productSlug ? PRODUCT_BY_SLUG.get(productSlug) : undefined);

      if (!catalogProduct) {
        return NextResponse.json(
          { success: false, error: 'One or more items in your cart are invalid.' },
          { status: 400 }
        );
      }

      const rawQty =
        typeof rawItem?.quantity === 'number'
          ? rawItem.quantity
          : Number(rawItem?.quantity);

      if (!Number.isInteger(rawQty) || rawQty < 1 || rawQty > 999) {
        return NextResponse.json(
          { success: false, error: 'Item quantities must be whole numbers between 1 and 999.' },
          { status: 400 }
        );
      }

      const flavor = sanitizeText(rawItem?.selectedFlavor, 100) || 'Standard';
      const unitPrice = catalogProduct.price;
      const lineTotal = unitPrice * rawQty;

      normalizedItems.push({
        name: catalogProduct.name,
        flavor,
        unitPrice,
        quantity: rawQty,
        lineTotal,
      });
    }

    const safeSubtotal = Number(
      normalizedItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2)
    );

    if (safeSubtotal < MINIMUM_ORDER_AMOUNT) {
      const remaining = (MINIMUM_ORDER_AMOUNT - safeSubtotal).toFixed(2);
      return NextResponse.json(
        {
          success: false,
          error: `Minimum order amount is $${MINIMUM_ORDER_AMOUNT.toFixed(2)}. Please add $${remaining} more to your cart.`,
        },
        { status: 400 }
      );
    }

    const normalizedCoupon = sanitizeText(couponCode, 40).toUpperCase();
    const safeDiscount =
      normalizedCoupon === VALID_COUPON_CODE
        ? Number((safeSubtotal * VALID_COUPON_DISCOUNT_RATE).toFixed(2))
        : 0;
    const safeShipping =
      safeSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_RATE;
    const safeTotal = Number(
      Math.max(0, safeSubtotal - safeDiscount + safeShipping).toFixed(2)
    );

    const customerEmail = customer.email.trim();
    const firstName = sanitizeText(customer.firstName, 100) || 'Customer';
    const lastName = sanitizeText(customer.lastName, 100);
    const fullName = `${firstName}${lastName ? ` ${lastName}` : ''}`;
    const phone = sanitizeText(customer.phone, 40);
    const address = sanitizeText(customer.address, 200);
    const apartment = sanitizeText(customer.apartment, 100);
    const city = sanitizeText(customer.city, 100);
    const state = sanitizeText(customer.state, 60);
    const zip = sanitizeText(customer.zip, 30);
    const notes = sanitizeText(customer.notes, 1000);
    const safePaymentMethod = sanitizeText(paymentMethod, 80) || 'Not specified';

    const fullAddress = [
      address,
      apartment,
      [city, state].filter(Boolean).join(', '),
      zip,
    ]
      .filter(Boolean)
      .join(' ')
      .trim();

    const orderId = `TC-${crypto.randomInt(100000, 1000000)}`;

    const itemsHtml = normalizedItems
      .map(
        (item) => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #374151;">
          <strong>${escapeHtml(item.name)}</strong><br/>
          <small style="color: #f59e0b;">Flavor/Strain: ${escapeHtml(item.flavor)}</small>
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #374151; text-align: center;">${item.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #374151; text-align: right;">${formatCurrency(item.lineTotal)}</td>
      </tr>
    `
      )
      .join('');

    const itemsText = normalizedItems
      .map(
        (item) =>
          `- ${item.name} (${item.flavor}) x${item.quantity}: ${formatCurrency(item.lineTotal)}`
      )
      .join('\n');

    const totalsHtml = `
      <div style="background-color: #1f2937; padding: 15px; border-radius: 6px; font-size: 14px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
          <span style="color: #9ca3af;">Subtotal:</span>
          <span>${formatCurrency(safeSubtotal)}</span>
        </div>
        ${
          safeDiscount > 0
            ? `
        <div style="display: flex; justify-content: space-between; margin-bottom: 5px; color: #10b981;">
          <span>Discount Applied (${escapeHtml(normalizedCoupon)}):</span>
          <span>-${formatCurrency(safeDiscount)}</span>
        </div>
        `
            : ''
        }
        <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
          <span style="color: #9ca3af;">Shipping:</span>
          <span>${safeShipping === 0 ? 'FREE Expedited' : formatCurrency(safeShipping)}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; color: #f59e0b; border-top: 1px solid #374151; padding-top: 10px; margin-top: 10px;">
          <span>Total:</span>
          <span>${formatCurrency(safeTotal)}</span>
        </div>
      </div>
    `;

    const mailConfig = getZohoMailConfig();

    if (mailConfig) {
      const transporter = createZohoTransporter(mailConfig);

      const merchantText = [
        `New Order Received - Torch Carts`,
        `Order ID: #${orderId}`,
        `Payment Method: ${safePaymentMethod}`,
        ``,
        `Customer Details:`,
        `Name: ${fullName}`,
        `Email: ${customerEmail}`,
        `Phone: ${phone || 'Not provided'}`,
        `Shipping Address: ${fullAddress || 'Not provided'}`,
        notes ? `Order Notes: ${notes}` : '',
        ``,
        `Items Ordered:`,
        itemsText,
        ``,
        `Subtotal: ${formatCurrency(safeSubtotal)}`,
        safeDiscount > 0 ? `Discount (${normalizedCoupon}): -${formatCurrency(safeDiscount)}` : '',
        `Shipping: ${safeShipping === 0 ? 'FREE Expedited' : formatCurrency(safeShipping)}`,
        `Total: ${formatCurrency(safeTotal)}`,
      ]
        .filter((line) => line !== undefined)
        .join('\n');

      const customerText = [
        `Thank you for your order, ${firstName}!`,
        `Order Receipt: #${orderId}`,
        `Payment Method: ${safePaymentMethod}`,
        ``,
        `Items Ordered:`,
        itemsText,
        ``,
        `Subtotal: ${formatCurrency(safeSubtotal)}`,
        safeDiscount > 0 ? `Discount (${normalizedCoupon}): -${formatCurrency(safeDiscount)}` : '',
        `Shipping: ${safeShipping === 0 ? 'FREE Expedited' : formatCurrency(safeShipping)}`,
        `Total: ${formatCurrency(safeTotal)}`,
        ``,
        `Shipping Address: ${fullAddress || 'Not provided'}`,
        notes ? `Order Notes: ${notes}` : '',
        ``,
        `Tracking updates will follow via email.`,
        `Torch Carts`,
      ]
        .filter((line) => line !== undefined)
        .join('\n');

      const [merchantResult, customerResult] = await Promise.allSettled([
        transporter.sendMail({
          from: mailConfig.from,
          to: mailConfig.siteEmail,
          replyTo: customerEmail,
          subject: stripHeaderBreaks(
            `[Torch Carts Order] #${orderId} - ${fullName} (${formatCurrency(safeTotal)})`
          ),
          text: merchantText,
          html: `
            <div style="font-family: Arial, sans-serif; background-color: #0d0f12; color: #ffffff; padding: 30px; border-radius: 8px; max-width: 600px; margin: 0 auto;">
              <div style="border-bottom: 2px solid #f59e0b; padding-bottom: 15px; margin-bottom: 20px;">
                <h1 style="color: #f59e0b; margin: 0; font-size: 22px;">New Order #${escapeHtml(orderId)}</h1>
                <p style="color: #9ca3af; margin: 6px 0 0 0; font-size: 13px;">Payment Method: ${escapeHtml(safePaymentMethod)}</p>
              </div>

              <div style="background-color: #1f2937; padding: 15px; border-radius: 6px; font-size: 14px; margin-bottom: 20px;">
                <p style="margin: 0 0 6px 0;"><strong>Customer:</strong> ${escapeHtml(fullName)}</p>
                <p style="margin: 0 0 6px 0;"><strong>Email:</strong> ${escapeHtml(customerEmail)}</p>
                <p style="margin: 0 0 6px 0;"><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p>
                <p style="margin: 0;"><strong>Shipping Address:</strong> ${escapeHtml(fullAddress || 'Not provided')}</p>
                ${
                  notes
                    ? `<p style="margin: 10px 0 0 0; color: #f59e0b;"><strong>Order Notes:</strong> ${escapeHtml(notes)}</p>`
                    : ''
                }
              </div>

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

              ${totalsHtml}
            </div>
          `,
        }),
        transporter.sendMail({
          from: mailConfig.from,
          to: customerEmail,
          replyTo: mailConfig.siteEmail,
          subject: stripHeaderBreaks(`Order Confirmation #${orderId} - Torch Carts`),
          text: customerText,
          html: `
            <div style="font-family: Arial, sans-serif; background-color: #0d0f12; color: #ffffff; padding: 30px; border-radius: 8px; max-width: 600px; margin: 0 auto;">
              <div style="text-align: center; border-bottom: 2px solid #f59e0b; padding-bottom: 15px;">
                <h1 style="color: #f59e0b; margin: 0;">TORCH CARTS</h1>
                <p style="color: #9ca3af; margin: 5px 0 0 0;">Official Order Receipt #${escapeHtml(orderId)}</p>
              </div>

              <p style="font-size: 16px; margin-top: 20px;">Thank you for your order, <strong>${escapeHtml(firstName)}</strong>!</p>
              <p style="color: #d1d5db;">Your order has been received and is being prepared for fulfillment. Tracking updates will follow via email.</p>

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

              ${totalsHtml}

              <div style="margin-top: 25px; padding: 15px; background-color: #1f2937; border-radius: 6px; font-size: 13px; color: #9ca3af;">
                <p style="margin: 0; font-weight: bold; color: #ffffff;">Discreet Shipping Address:</p>
                <p style="margin: 5px 0 0 0;">${escapeHtml(fullAddress || 'Not provided')}</p>
                <p style="margin: 10px 0 0 0;"><strong style="color: #ffffff;">Payment Method:</strong> ${escapeHtml(safePaymentMethod)}</p>
                ${
                  notes
                    ? `<p style="margin: 10px 0 0 0;"><strong style="color: #ffffff;">Order Notes:</strong> ${escapeHtml(notes)}</p>`
                    : ''
                }
              </div>

              <p style="text-align: center; color: #6b7280; font-size: 12px; margin-top: 30px;">
                Torch Carts | 100% Farm Bill Compliant | Age 21+ Verified
              </p>
            </div>
          `,
        }),
      ]);

      if (merchantResult.status === 'rejected') {
        console.error('[Zoho Mail SMTP] Failed to send merchant order notification:', merchantResult.reason);
        return NextResponse.json(
          { success: false, error: 'Unable to send your order notification right now. Please try again.' },
          { status: 500 }
        );
      }

      if (customerResult.status === 'rejected') {
        console.error('[Zoho Mail SMTP] Failed to send customer order receipt:', customerResult.reason);
      } else {
        console.log(`[Zoho Mail SMTP] Order #${orderId} emailed to site inbox and customer.`);
      }

      return NextResponse.json({
        success: true,
        orderId,
        emailMode: 'smtp',
        customerEmailSent: customerResult.status === 'fulfilled',
        message: `Order #${orderId} placed successfully! A confirmation email has been sent.`,
      });
    }

    console.log(`[Zoho Mail SMTP Simulation] Credentials not set in env. Simulated order #${orderId}`);

    return NextResponse.json({
      success: true,
      orderId,
      emailMode: 'simulated',
      message: `Order #${orderId} placed successfully!`,
    });
  } catch (error) {
    console.error('[Order API Error]', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process order. Please try again.' },
      { status: 500 }
    );
  }
}
