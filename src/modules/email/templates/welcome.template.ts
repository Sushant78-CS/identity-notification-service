import { baseTemplate } from "./base.template";
import { escapeHtml } from "../../../utils/html";

interface WelcomeTemplateOptions {
  recipientName: string;
}

export const welcomeTemplate = ({
  recipientName,
}: WelcomeTemplateOptions): string => {
  const safeName = escapeHtml(recipientName);

  const content = `
    <p style="
      margin: 0 0 12px;
      color: #737373;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    ">
      ACCOUNT NOTIFICATION
    </p>

    <h1 style="
      margin: 0 0 18px;
      color: #171717;
      font-size: 28px;
      line-height: 1.3;
      letter-spacing: -0.8px;
    ">
      Welcome, ${safeName}!
    </h1>

    <p style="
      margin: 0 0 18px;
      color: #525252;
      font-size: 15px;
      line-height: 1.8;
    ">
      We're happy to have you with us.
      Your journey with Identity starts here.
    </p>

    <table
      role="presentation"
      width="100%"
      cellpadding="0"
      cellspacing="0"
      border="0"
      style="
        margin: 26px 0;
        background-color: #f7f7f7;
        border: 1px solid #eeeeee;
        border-radius: 8px;
      "
    >
      <tr>
        <td style="padding: 18px 20px;">
          <p style="
            margin: 0 0 6px;
            color: #171717;
            font-size: 14px;
            font-weight: 600;
          ">
            Your account is ready
          </p>

          <p style="
            margin: 0;
            color: #737373;
            font-size: 13px;
            line-height: 1.7;
          ">
            You can now use Identity to access your
            college services and stay connected
            with your institution.
          </p>
        </td>
      </tr>
    </table>

    <p style="
      margin: 0 0 26px;
      color: #525252;
      font-size: 14px;
      line-height: 1.8;
    ">
      If you have any questions or need assistance,
      please contact your college administrator.
    </p>

    <p style="
      margin: 0;
      color: #525252;
      font-size: 14px;
      line-height: 1.8;
    ">
      Regards,<br />
      <strong style="color: #171717;">
        Identity Team
      </strong>
    </p>
  `;

  return baseTemplate({
    title: "Welcome to Identity",
    preheader: "Your Identity account is ready. Welcome aboard!",
    content,
  });
};
