// ponytail: SendGrid stub — wire @sendgrid/mail + template when SENDGRID_API_KEY is set.
export async function sendPasswordResetEmail(to: string, resetToken: string): Promise<void> {
  if (!process.env.SENDGRID_API_KEY) return;
  const resetUrl = `${process.env.APP_URL ?? "https://heldy.com"}/reset-password?token=${resetToken}`;
  // TODO: sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  // await sgMail.send({ to, from: process.env.FROM_EMAIL, subject: "Reset your Heldy password", text: `Reset link: ${resetUrl}` });
  void to;
  void resetUrl;
}