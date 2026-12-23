import nodemailer, { type Transporter } from 'nodemailer';

export interface ZohoMailConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  siteEmail: string;
}

const EMAIL_PATTERN = /^[^\s@<>(),;:"[\]]+@[^\s@<>(),;:"[\]]+\.[^\s@<>(),;:"[\]]+$/;

function readEnv(name: string): string {
  const value = process.env[name];
  return typeof value === 'string' ? value.trim() : '';
}

export function stripHeaderBreaks(value: unknown, maxLength = 200): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength);
}

export function isValidEmail(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 254 || /[\r\n]/.test(trimmed)) {
    return false;
  }
  return EMAIL_PATTERN.test(trimmed);
}

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function toSafeNumber(value: unknown): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export function formatCurrency(value: unknown): string {
  return `$${toSafeNumber(value).toFixed(2)}`;
}

export function getZohoMailConfig(): ZohoMailConfig | null {
  const user = readEnv('ZOHO_MAIL_USER');
  const pass = readEnv('ZOHO_MAIL_PASSWORD');

  if (!user || !pass) {
    return null;
  }

  const host = readEnv('ZOHO_MAIL_HOST') || 'smtp.zoho.com';
  const rawPort = parseInt(readEnv('ZOHO_MAIL_PORT') || '465', 10);
  const port = Number.isFinite(rawPort) && rawPort > 0 && rawPort <= 65535 ? rawPort : 465;
  const secure = port === 465;

  const configuredFrom = stripHeaderBreaks(readEnv('ZOHO_MAIL_FROM'), 320);
  const from = configuredFrom || `Torch Carts <${user}>`;

  const configuredTo = stripHeaderBreaks(readEnv('ZOHO_MAIL_TO'), 500);
  const validRecipients = configuredTo
    .split(',')
    .map((entry) => entry.trim())
    .filter((entry) => isValidEmail(entry));

  const siteEmail = validRecipients.length > 0 ? validRecipients.join(', ') : user;

  return {
    host,
    port,
    secure,
    user,
    pass,
    from,
    siteEmail,
  };
}

export function createZohoTransporter(config: ZohoMailConfig): Transporter {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: !config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}
