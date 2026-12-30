interface BaseTemplateOptions {
  title: string;
  preheader: string;
  content: string;
}

export const baseTemplate = ({
  title,
  preheader,
  content,
}: BaseTemplateOptions): string => {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="color-scheme" content="light" />
        <title>${title}</title>
      </head>

      <body style="
        margin: 0;
        padding: 40px 16px;
        background-color: #f5f5f5;
        font-family: Arial, Helvetica, sans-serif;
        color: #202124;
      ">

        <!-- Preview text -->
        <div style="
          display: none;
          max-height: 0;
          overflow: hidden;
          opacity: 0;
        ">
          ${preheader}
        </div>

        <table
          role="presentation"
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
        >
          <tr>
            <td align="center">

              <!-- Email card -->
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  max-width: 560px;
                  background-color: #ffffff;
                  border: 1px solid #e8e8e8;
                  border-radius: 12px;
                  overflow: hidden;
                "
              >

                <!-- Header -->
                <tr>
                  <td style="
                    padding: 25px 32px;
                    background-color: #171717;
                  ">
                    <table role="presentation" width="100%">
                      <tr>
                        <td>
                          <span style="
                            font-size: 23px;
                            font-weight: 700;
                            letter-spacing: -0.5px;
                            color: #ffffff;
                          ">
                            IDENTITY
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Main content -->
                <tr>
                  <td style="
                    padding: 38px 32px 42px;
                  ">
                    ${content}
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="
                    padding: 24px 32px;
                    background-color: #fafafa;
                    border-top: 1px solid #eeeeee;
                    text-align: center;
                  ">
                    <p style="
                      margin: 0 0 8px;
                      color: #525252;
                      font-size: 13px;
                      font-weight: 600;
                    ">
                      IDENTITY
                    </p>

                    <p style="
                      margin: 0;
                      color: #a3a3a3;
                      font-size: 12px;
                      line-height: 1.6;
                    ">
                      This is an automated notification.
                      Please do not reply to this email.
                    </p>
                  </td>
                </tr>

              </table>

              <!-- Outside footer -->
              <p style="
                margin: 20px 0 0;
                color: #a3a3a3;
                font-size: 11px;
                text-align: center;
              ">
                © ${new Date().getFullYear()} Identity. All rights reserved.
              </p>

            </td>
          </tr>
        </table>

      </body>
    </html>
  `;
};
