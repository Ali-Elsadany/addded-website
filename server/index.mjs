import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const ENV_PATH = path.join(ROOT_DIR, '.env');
const LOG_PATH = path.join(__dirname, 'inquiries.log.jsonl');

const PORT = Number(process.env.PORT || 4173);
const MAX_BODY_BYTES = 32 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

// Simple in-memory rate limit: 10 requests per 15 minutes per IP
const rateLimitMap = new Map();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function readEnvFile() {
  const fileVars = {};
  if (!fs.existsSync(ENV_PATH)) return fileVars;
  const raw = fs.readFileSync(ENV_PATH, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fileVars[key] = value;
  }
  return fileVars;
}

function getMailConfig() {
  const fileVars = readEnvFile();
  const get = (key, fallback = '') => {
    const v = fileVars[key] ?? process.env[key];
    return typeof v === 'string' && v.trim() !== '' ? v.trim() : fallback;
  };

  const toEmail = get('INQUIRY_TO_EMAIL', 'yasser.ossama@addded.net');
  const ccRaw = get('INQUIRY_CC_EMAILS', '');
  const ccEmails = ccRaw
    .split(',')
    .map((e) => e.trim())
    .filter((e) => EMAIL_PATTERN.test(e));

  const smtpHost = get('SMTP_HOST', 'smtp.gmail.com');
  const smtpPort = Number(get('SMTP_PORT', '465'));
  const smtpSecure = get('SMTP_SECURE', smtpPort === 465 ? 'true' : 'false') === 'true';
  const smtpUser = get('SMTP_USER', '');
  const smtpPass = get('SMTP_PASS', '').replace(/\s+/g, '');
  const resendApiKey = get('RESEND_API_KEY', '');
  const resendFrom = get('RESEND_FROM', 'ADDDED Website <onboarding@resend.dev>');

  let provider = 'none';
  if (smtpUser && smtpPass) {
    provider = 'smtp';
  } else if (resendApiKey) {
    provider = 'resend';
  }

  return {
    provider,
    toEmail,
    ccEmails,
    smtpHost,
    smtpPort,
    smtpSecure,
    smtpUser,
    smtpPass,
    resendApiKey,
    resendFrom,
  };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailContent(inquiry) {
  const subject = `ADDDED Website Inquiry — ${inquiry.service}`;
  const submittedAt = new Date().toISOString();

  const text = [
    'New Inquiry from ADDDED Website',
    '================================',
    `Name: ${inquiry.name}`,
    `Company: ${inquiry.company || 'Not specified'}`,
    `Email: ${inquiry.email}`,
    `Phone / WhatsApp: ${inquiry.phone || 'Not specified'}`,
    `Service of Interest: ${inquiry.service}`,
    `Language: ${inquiry.language || 'en'}`,
    `Submitted At (UTC): ${submittedAt}`,
    '',
    'Message:',
    inquiry.message,
  ].join('\n');

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e4e4e7; background: #ffffff;">
      <div style="height: 4px; background: #DC0A0A;"></div>
      <div style="background: #141416; color: #ffffff; padding: 24px 28px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #fca5a5; font-weight: 700;">ADDDED — WE ADD VALUE</p>
        <h1 style="margin: 8px 0 0; font-size: 20px; font-weight: 700; color: #ffffff;">New Website Inquiry</h1>
      </div>
      <div style="padding: 24px 28px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #52525b; width: 170px; font-weight: 600;">Full Name</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #141416;">${escapeHtml(inquiry.name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #52525b; font-weight: 600;">Company</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #141416;">${escapeHtml(inquiry.company || 'Not specified')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #52525b; font-weight: 600;">Email</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #0D1B8E;"><a href="mailto:${escapeHtml(inquiry.email)}" style="color: #0D1B8E;">${escapeHtml(inquiry.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #52525b; font-weight: 600;">Phone / WhatsApp</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #141416;">${escapeHtml(inquiry.phone || 'Not specified')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #52525b; font-weight: 600;">Service</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #e4e4e7; color: #DC0A0A; font-weight: 700;">${escapeHtml(inquiry.service)}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #f4f4f6; border-left: 4px solid #DC0A0A;">
          <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #52525b; font-weight: 700;">Inquiry Message</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #141416; white-space: pre-wrap;">${escapeHtml(inquiry.message)}</p>
        </div>
        <p style="margin: 20px 0 0; font-size: 12px; color: #71717a;">
          Submitted via www.addded.net at ${submittedAt} (UTC). Reply directly to this email to respond to ${escapeHtml(inquiry.name)}.
        </p>
      </div>
    </div>
  `;

  return { subject, text, html };
}

async function sendEmail(config, inquiry) {
  const { subject, text, html } = buildEmailContent(inquiry);

  if (config.provider === 'smtp') {
    const transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: config.smtpPort,
      secure: config.smtpSecure,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"ADDDED Website" <${config.smtpUser}>`,
      to: config.toEmail,
      cc: config.ccEmails.length > 0 ? config.ccEmails : undefined,
      replyTo: inquiry.email,
      subject,
      text,
      html,
    });
    return { provider: 'smtp' };
  }

  if (config.provider === 'resend') {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.resendFrom,
        to: [config.toEmail],
        cc: config.ccEmails.length > 0 ? config.ccEmails : undefined,
        reply_to: inquiry.email,
        subject,
        text,
        html,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Resend API error (${res.status}): ${errBody}`);
    }
    return { provider: 'resend' };
  }

  const err = new Error('Email backend credentials are not configured yet in .env');
  err.code = 'MAIL_NOT_CONFIGURED';
  throw err;
}

function appendInquiryLog(record) {
  try {
    fs.appendFileSync(LOG_PATH, JSON.stringify(record) + '\n', 'utf8');
  } catch (err) {
    console.error('Failed to append inquiry log:', err);
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let totalBytes = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Payload too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        resolve(parsed);
      } catch {
        reject(Object.assign(new Error('Invalid JSON payload'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function serveStaticFile(req, res, pathname) {
  const decodedPath = decodeURIComponent(pathname);
  const safeRelative = path.normalize(decodedPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safeRelative === '/' ? 'index.html' : safeRelative);

  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const existsAsFile = fs.existsSync(filePath) && fs.statSync(filePath).isFile();
  if (!existsAsFile) {
    // SPA fallback for React Router paths (/about, /services, /contact)
    filePath = path.join(DIST_DIR, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('dist/index.html not found. Run npm run build first.');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = pathname.startsWith('/assets/')
    ? 'public, max-age=31536000, immutable'
    : 'no-cache';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/api/health') {
    const config = getMailConfig();
    sendJson(res, 200, {
      ok: true,
      mailConfigured: config.provider !== 'none',
      provider: config.provider,
      recipient: config.toEmail,
      ccCount: config.ccEmails.length,
    });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/inquiry') {
    const clientIp =
      String(req.headers['cf-connecting-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown')
        .split(',')[0]
        .trim();

    if (!checkRateLimit(clientIp)) {
      sendJson(res, 429, {
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many inquiries sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    try {
      const body = await readJsonBody(req);

      // Silent spam trap
      if (typeof body._honey === 'string' && body._honey.trim().length > 0) {
        sendJson(res, 200, { ok: true });
        return;
      }

      const inquiry = {
        name: String(body.name || '').trim(),
        company: String(body.company || '').trim(),
        email: String(body.email || '').trim(),
        phone: String(body.phone || '').trim(),
        service: String(body.service || '').trim(),
        message: String(body.message || '').trim(),
        language: body.language === 'ar' ? 'ar' : 'en',
      };

      if (!inquiry.name || !inquiry.email || !EMAIL_PATTERN.test(inquiry.email) || !inquiry.service || !inquiry.message) {
        sendJson(res, 400, {
          ok: false,
          code: 'VALIDATION_ERROR',
          error: 'Please complete all required fields with a valid email address.',
        });
        return;
      }

      const config = getMailConfig();
      const timestamp = new Date().toISOString();

      try {
        const result = await sendEmail(config, inquiry);
        appendInquiryLog({ timestamp, status: 'sent', provider: result.provider, ...inquiry });
        sendJson(res, 200, { ok: true, provider: result.provider });
      } catch (mailErr) {
        appendInquiryLog({
          timestamp,
          status: mailErr.code === 'MAIL_NOT_CONFIGURED' ? 'logged_unconfigured' : 'failed',
          error: mailErr.message,
          ...inquiry,
        });

        if (mailErr.code === 'MAIL_NOT_CONFIGURED') {
          sendJson(res, 503, {
            ok: false,
            code: 'MAIL_NOT_CONFIGURED',
            error:
              'Backend email credentials (SMTP_PASS or RESEND_API_KEY) are not configured in .env yet.',
          });
          return;
        }

        console.error('Failed to send inquiry email:', mailErr);
        sendJson(res, 502, {
          ok: false,
          code: 'MAIL_SEND_FAILED',
          error: 'Failed to deliver email through the mail server.',
        });
      }
    } catch (err) {
      sendJson(res, err.statusCode || 400, {
        ok: false,
        code: 'BAD_REQUEST',
        error: err.message || 'Invalid request',
      });
    }
    return;
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    serveStaticFile(req, res, url.pathname);
    return;
  }

  res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Method Not Allowed');
});

server.listen(PORT, '0.0.0.0', () => {
  const cfg = getMailConfig();
  console.log(`ADDDED full-stack server running at http://localhost:${PORT}`);
  console.log(
    `Mail provider: ${cfg.provider} | Recipient: ${cfg.toEmail}${
      cfg.ccEmails.length ? ` | CC: ${cfg.ccEmails.join(', ')}` : ''
    }`
  );
});
