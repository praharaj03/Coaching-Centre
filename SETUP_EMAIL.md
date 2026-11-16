# Configure feedback delivery

Add these server-only values to `.env.local`, preserving your existing values:

```dotenv
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASSWORD=your-smtp-password
FEEDBACK_FROM=verified-sender@example.com
FEEDBACK_TO=feedback-inbox@example.com
```

Use the SMTP provider's hostname, credentials, and verified sender address. Port 465 uses implicit TLS; other ports require STARTTLS. For Gmail, use an app password if required by your account. Restart the development server after editing the environment. Configure the same settings in your production host.

Submit a test from `/feedback` after configuring the service. A success message means the SMTP server accepted the email; check the recipient's inbox and spam folder to confirm final delivery. If sending fails, the form preserves its contents and offers a direct email link.

The visitor's email is set as `Reply-To`; the verified sender remains `From`. The endpoint accepts only bounded text fields and a rating from 0 to 5. It applies an instance-local rate limit of three submissions per email and thirty total submissions per fifteen minutes. Use a shared abuse-prevention service for deployments with multiple server processes.
