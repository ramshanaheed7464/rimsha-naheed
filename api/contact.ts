import type { VercelRequest, VercelResponse } from '@vercel/node';

const TO_EMAIL      = 'ramshanaheed7264@gmail.com';
const TO_NAME       = 'Rimsha Naheed';
const SENDER_EMAIL  = process.env.BREVO_SENDER_EMAIL ?? TO_EMAIL;
const SENDER_NAME   = process.env.BREVO_SENDER_NAME  ?? 'Portfolio Contact';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { from_name, reply_to, subject, message } = req.body as Record<string, string>;

  if (!from_name?.trim() || !reply_to?.trim() || !subject?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(reply_to)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  const safeText = (s: string) => s.replace(/</g, '&lt;').replace(/>/g, '&gt;');

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'api-key': process.env.BREVO_API_KEY!,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender:  { name: SENDER_NAME, email: SENDER_EMAIL },
        to:      [{ email: TO_EMAIL, name: TO_NAME }],
        replyTo: { email: reply_to, name: from_name },
        subject: `[Portfolio] ${subject}`,
        htmlContent: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
            <h2 style="color:#6366f1;margin-bottom:4px">New portfolio message</h2>
            <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0"/>
            <p><strong>Name:</strong> ${safeText(from_name)}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeText(reply_to)}">${safeText(reply_to)}</a></p>
            <p><strong>Subject:</strong> ${safeText(subject)}</p>
            <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0"/>
            <p style="white-space:pre-wrap;color:#374151">${safeText(message)}</p>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      console.error('Brevo error:', err);
      return res.status(502).json({ error: 'Failed to send email. Please try again.' });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
