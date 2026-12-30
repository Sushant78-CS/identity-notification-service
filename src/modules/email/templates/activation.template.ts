import { baseTemplate } from "./base.template";
import { escapeHtml } from "../../../utils/html";

interface ActivationTemplateOptions {
  recipientName: string;
  activationUrl: string;
  expiresIn: string;
}

export const activationTemplate = ({
  recipientName,
  activationUrl,
  expiresIn,
}: ActivationTemplateOptions): string => {
  const safeName = escapeHtml(recipientName);
  const safeExpiry = escapeHtml(expiresIn);

  // Only allow HTTPS URLs, or HTTP for localhost development.
  let safeActivationUrl: string;

  try {
    const url = new URL(activationUrl);

    const isHttps = url.protocol === "https:";
    const isLocalhost =
      url.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(url.hostname);

    if (!isHttps && !isLocalhost) {
      throw new Error("Invalid activation URL protocol");
    }

    safeActivationUrl = escapeHtml(url.toString());
  } catch {
    throw new Error("Invalid activation URL");
  }

  const content = `
    <p style="
      margin: 0 0 12px;
      color: #737373;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
    ">
      ACCOUNT ACTIVATION
    </p>

    <h1 style="
      margin: 0 0 18px;
      color: #171717;
      font-size: 28px;
      line-height: 1.3;
      letter-spacing: -0.8px;
    ">
      Welcome to Identity!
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
      Your college has created an Identity account for you.
      Complete the activation process to get started.
    </p>

    <!-- Activation button -->
    <table
      role="presentation"
      cellpadding="0"
      cellspacing="0"
      border="0"
      style="margin: 28px 0;"
    >
      <tr>
        <td
          align="center"
          bgcolor="#171717"
          style="border-radius: 7px;"
        >
          <a
            href="${safeActivationUrl}"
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
            Activate My Account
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
      This activation link expires in
      <strong>${safeExpiry}</strong>.
    </p>

    <p style="
      margin: 0 0 24px;
      color: #737373;
      font-size: 13px;
      line-height: 1.7;
    ">
      If the button doesn't work, copy and paste this
      link into your browser:
    </p>

    <p style="
      margin: 0 0 28px;
      padding: 14px;
      background-color: #f7f7f7;
      border: 1px solid #eeeeee;
      border-radius: 6px;
      font-size: 12px;
      line-height: 1.7;
      word-break: break-all;
    ">
      <a
        href="${safeActivationUrl}"
        style="color: #525252;"
      >
        ${safeActivationUrl}
      </a>
    </p>

    <p style="
      margin: 0;
      color: #737373;
      font-size: 13px;
      line-height: 1.7;
    ">
      If you weren't expecting this email, please
      contact your college administrator.
    </p>
  `;

  return baseTemplate({
    title: "Activate Your Identity Account",
    preheader: "Your college account is ready. Activate it to get started.",
    content,
  });
};
