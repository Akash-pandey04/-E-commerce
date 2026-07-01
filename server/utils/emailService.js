import { Resend } from "resend";

export const sendOTPEmail = async (email, otp, type = "register") => {
  const apiKey = process.env.RESEND_API_KEY || "re_RuNUC9cH_FySyQcpcPojP3KFLkqZF8w7y";

  const subject = type === "register" 
    ? "Verify your email - MODERNO" 
    : "Reset your password - MODERNO";

  const messageText = type === "register"
    ? `Your 6-digit OTP verification code is: ${otp}`
    : `Your 6-digit password reset OTP verification code is: ${otp}`;

  const htmlContent = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; padding: 30px; border-radius: 8px;">
      <h2 style="font-family: serif; font-size: 24px; font-weight: bold; text-align: center; margin-bottom: 24px; letter-spacing: 0.1em; color: #1a1a1a;">MODERNO</h2>
      <p style="font-size: 16px; color: #4a5568; line-height: 1.6;">Hello,</p>
      <p style="font-size: 16px; color: #4a5568; line-height: 1.6;">
        ${type === "register" 
          ? "Thank you for creating an account with MODERNO. Please enter the following 6-digit OTP code to verify your email address:" 
          : "We received a request to reset your password. Please enter the following 6-digit OTP code to complete the reset process:"}
      </p>
      <div style="text-align: center; margin: 30px 0;">
        <span style="font-family: monospace; font-size: 32px; font-weight: bold; background-color: #f7fafc; border: 1px solid #cbd5e0; padding: 12px 24px; border-radius: 4px; letter-spacing: 0.25em; display: inline-block;">${otp}</span>
      </div>
      <p style="font-size: 14px; color: #718096; line-height: 1.6;">This code is valid for 10 minutes. If you did not request this, please ignore this email.</p>
      <hr style="border: 0; border-top: 1px solid #edf2f7; margin: 30px 0;" />
      <p style="font-size: 12px; color: #a0aec0; text-align: center;">MODERNO, Inc. | Elegant Men's Fashion Online</p>
    </div>
  `;

  if (apiKey) {
    try {
      const resend = new Resend(apiKey);

      const response = await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: email,
        subject,
        text: messageText,
        html: htmlContent,
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      console.log(`[RESEND EMAIL SENT] Message ID: ${response.data.id} to ${email}`);
      return true;
    } catch (error) {
      console.error("[RESEND EMAIL ERROR] Failed to send email via Resend:", error.message);
    }
  }

  // Fallback to console simulation if Resend not configured/failed
  console.log(`\n========================================`);
  console.log(`[OTP EMAIL SIMULATION - NO RESEND API KEY CONFIGURED]`);
  console.log(`To: ${email}`);
  console.log(`Subject: ${subject}`);
  console.log(`Text: ${messageText}`);
  console.log(`========================================\n`);
  return false;
};

export const sendSubscriptionEmail = async (email) => {
  const apiKey = process.env.RESEND_API_KEY || "re_RuNUC9cH_FySyQcpcPojP3KFLkqZF8w7y";
  const subject = "Welcome to the MODERNO Club! 🎉";
  const messageText = "Welcome to the MODERNO Club! You have successfully subscribed to our newsletter.";
  const htmlContent = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; padding: 30px; border-radius: 8px;">
      <h2 style="font-family: serif; font-size: 24px; font-weight: bold; text-align: center; margin-bottom: 24px; letter-spacing: 0.1em; color: #1a1a1a;">MODERNO</h2>
      <p style="font-size: 16px; color: #4a5568; line-height: 1.6;">Hello,</p>
      <p style="font-size: 16px; color: #4a5568; line-height: 1.6;">
        Welcome to the <strong>MODERNO Club</strong>! 🎉
      </p>
      <p style="font-size: 16px; color: #4a5568; line-height: 1.6;">
        Thank you for subscribing to our newsletter. You are now part of an exclusive circle of style-conscious men.
      </p>
      <p style="font-size: 16px; color: #4a5568; line-height: 1.6;">
        Here is what you can look forward to:
      </p>
      <ul style="font-size: 16px; color: #4a5568; line-height: 1.6;">
        <li>Early access to new collection drops</li>
        <li>Subscribers-only exclusive offers & free giveaways</li>
        <li>Curated style tips & wardrobe inspiration</li>
      </ul>
      <p style="font-size: 16px; color: #4a5568; line-height: 1.6;">
        Use code <strong>WELCOME10</strong> at checkout to get 10% off on your first order!
      </p>
      <hr style="border: 0; border-top: 1px solid #edf2f7; margin: 30px 0;" />
      <p style="font-size: 12px; color: #a0aec0; text-align: center;">MODERNO, Inc. | Elegant Men's Fashion Online</p>
    </div>
  `;

  if (apiKey) {
    try {
      const resend = new Resend(apiKey);
      const response = await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: email,
        subject,
        text: messageText,
        html: htmlContent,
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      console.log(`[RESEND SUBSCRIPTION EMAIL SENT] Message ID: ${response.data.id} to ${email}`);
      return true;
    } catch (error) {
      console.error("[RESEND SUBSCRIPTION EMAIL ERROR] Failed to send email via Resend:", error.message);
    }
  }

  // Fallback to console simulation
  console.log(`\n========================================`);
  console.log(`[SUBSCRIPTION EMAIL SIMULATION - NO RESEND API KEY CONFIGURED]`);
  console.log(`To: ${email}`);
  console.log(`Subject: ${subject}`);
  console.log(`Text: ${messageText}`);
  console.log(`========================================\n`);
  return false;
};

