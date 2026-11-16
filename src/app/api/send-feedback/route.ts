import nodemailer from 'nodemailer';
import { validateFeedback } from '@/lib/feedback';
import { checkOrigin, errorResponse, HttpError, rateLimit, readJson } from '@/lib/http';

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    rateLimit('feedback:global', 30, 900_000);
    const feedback = validateFeedback(await readJson(request, 24_576));
    rateLimit(`feedback:${feedback.email.toLowerCase()}`, 3, 900_000);
    const { SMTP_HOST, SMTP_USER, SMTP_PASSWORD, FEEDBACK_FROM, FEEDBACK_TO } = process.env;
    const port = Number(process.env.SMTP_PORT || 587);
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !FEEDBACK_FROM || !FEEDBACK_TO || !Number.isInteger(port) || port < 1 || port > 65535) {
      throw new HttpError(503, 'Email delivery is not configured yet. Please contact us by email.');
    }
    const transport = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
      disableFileAccess: true, disableUrlAccess: true,
    });
    const result = await transport.sendMail({
      from: FEEDBACK_FROM, to: FEEDBACK_TO, replyTo: feedback.email,
      subject: `Website feedback: ${feedback.subject}`,
      text: `Name: ${feedback.name}\nEmail: ${feedback.email}\nRating: ${feedback.rating || 'Not rated'}\n\n${feedback.message}`,
    });
    if (!result.accepted?.length) throw new Error('Feedback was not accepted by the mail server');
    return Response.json({ success: true, message: 'Your feedback has been submitted.' });
  } catch (error) {
    return errorResponse(error, 'Could not send your message. Please try again later or contact us by email.');
  }
}
