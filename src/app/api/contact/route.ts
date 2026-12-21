import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const attempts = new Map<string, number[]>();
const windowMs = 60_000;

function limited(key: string) {
  const cutoff = Date.now() - windowMs;
  attempts.forEach((times, id) => {
    if (times[times.length - 1] <= cutoff) attempts.delete(id);
  });
  const recent = (attempts.get(key) || []).filter(t => t > cutoff);
  if (recent.length >= 5 || attempts.size >= 5000) return true;
  attempts.set(key, [...recent, Date.now()]);
  return false;
}

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(req: Request) {
  const unavailable = 'Message delivery is unavailable. Please use the direct email link.';
  if (Number(req.headers.get('content-length')) > 32000) return error('Message too long.', 413);
  let data;
  try {
    data = req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')
      ? Object.fromEntries(await req.formData())
      : await req.json();
  } catch {
    return error('Invalid form data.', 400);
  }
  const field = (key: string) => typeof data?.[key] === 'string' ? data[key].trim() as string : '';
  const name = field('name');
  const email = field('email');
  const subject = field('subject');
  const message = field('message');
  if (!name || !subject || !message || name.length > 100 || subject.length > 160 ||
      email.length > 254 || message.length > 4000 || /[\r\n]/.test(name + subject) ||
      !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) {
    return error('Please check your name, email, subject and message.', 400);
  }

  // Per-instance throttling. Only trust the proxy identifier on Vercel.
  const ip = process.env.VERCEL ? req.headers.get('x-vercel-forwarded-for') : null;
  if (limited(ip || 'local')) return error('Please wait a minute before trying again.', 429);
  const user = process.env.EMAIL_USER || 'sayedshahloobpofficial@gmail.com';
  const pass = process.env.EMAIL_PASS;
  if (!pass) return error(unavailable, 503);
  try {
    const transport = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
    await transport.sendMail({
      from: user,
      to: process.env.EMAIL_TO || user,
      replyTo: email,
      subject: '[Portfolio] ' + subject,
      text: ['Name: ' + name, 'Email: ' + email, '', message].join('\n'),
    });
    return NextResponse.json({ success: true });
  } catch {
    return error(unavailable, 502);
  }
}
