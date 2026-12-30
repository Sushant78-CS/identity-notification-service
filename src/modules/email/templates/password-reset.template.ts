import { baseTemplate } from "./base.template";
import { escapeHtml } from "../../../utils/html";

interface PasswordResetTemplateOptions {
  recipientName: string;
  resetUrl: string;
  expiresIn: string;
}

export const passwordResetTemplate = ({
  recipientName,
  resetUrl,
  expiresIn,
}: PasswordResetTemplateOptions): string => {
  const safeName = escapeHtml(recipientName);
  const safeExpiry = escapeHtml(expiresIn);

  let safeResetUrl: string;

  try {
    const url = new URL(resetUrl);

    const isHttps = url.protocol === "https:";
    const isLocalhost =
      url.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(url.hostname);

    if (!isHttps && !isLocalhost) {
      throw new Error("Invalid reset URL protocol");
    }

    safeResetUrl = escapeHtml(url.toString());
  } catch {
    throw new Error("Invalid password reset URL");
  }

  const content = `
    <p style="
      margin: 0 0 12px;
      color: #737373;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
    ">
      SECURITY NOTIFICATION
    </p>

    <h1 style="
      margin: 0 0 18px;
      color: #171717;
      font-size: 28px;
      line-height: 1.3;
    ">
      Reset your password
    </h1>

    <p style="
      margin: 0 0 18px;
      color: #525252;
      font-size: 15px;
      line-height: 1.8;
    ">
      Hello ${safeName},
    </p>

    <p style="
      margin: 0 0 24px;
      color: #525252;
      font-size: 15px;
      line-height: 1.8;
    ">
      We received a request to reset the password
      associated with your Identity account.
      Use the button below to choose a new password.
    </p>

    <table
      role="presentation"
      cellpadding="0"
      cellspacing="0"
      border="0"
      style="margin: 28px 0;"
    >
      <tr>
        <td bgcolor="#171717" style="border-radius: 7px;">
          <a
            href="${safeResetUrl}"
            target="_blank"
            style="
              display: inline-block;
              padding: 15px 28px;
              color: #ffffff;
              font-size: 14px;
              font-weight: 600;
              text-decoration: none;
              border-radius: 7px;
            "
          >
            Reset Password
          </a>
        </td>
      </tr>
    </table>

    <p style="
      margin: 0 0 8px;
      color: #737373;
      font-size: 13px;
      line-height: 1.7;
    ">
      This link expires in
      <strong>${safeExpiry}</strong>.
    </p>

    <p style="
      margin: 0 0 12px;
      color: #737373;
      font-size: 13px;
      line-height: 1.7;
    ">
      If the button doesn't work, copy and paste
      this link into your browser:
    </p>

    <p style="
      margin: 0 0 26px;
      padding: 14px;
      background-color: #f7f7f7;
      border: 1px solid #eeeeee;
      border-radius: 6px;
      font-size: 12px;
      line-height: 1.7;
      word-break: break-all;
    ">
      <a href="${safeResetUrl}" style="color: #525252;">
        ${safeResetUrl}
      </a>
    </p>

    <p style="
      margin: 0;
      color: #737373;
      font-size: 13px;
      line-height: 1.7;
    ">
      If you didn't request a password reset,
      you can safely ignore this email.
      Your password will remain unchanged.
    </p>
  `;

  return baseTemplate({
    title: "Reset Your Identity Password",
    preheader: "Use the secure link to reset your Identity password.",
    content,
  });
};
