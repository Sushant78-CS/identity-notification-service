import type { SendEmailRequest } from "./email.schema";

import { welcomeTemplate } from "./templates/welcome.template";
import { activationTemplate } from "./templates/activation.template";
import { passwordResetTemplate } from "./templates/password-reset.template";

export const renderEmailTemplate = (
  request: SendEmailRequest,
): string | undefined => {
  if (!("template" in request)) {
    return undefined;
  }

  switch (request.template) {
    case "welcome":
      return welcomeTemplate({
        recipientName: request.recipientName,
      });

    case "activation":
      return activationTemplate({
        recipientName: request.recipientName,
        activationUrl: request.activationUrl,
        expiresIn: request.expiresIn,
      });

    case "password-reset":
      return passwordResetTemplate({
        recipientName: request.recipientName,
        resetUrl: request.resetUrl,
        expiresIn: request.expiresIn,
      });
  }
};
