
import ENV_CONFIG from "../config/env.config";

// ---------------------------------------------
// 1. BRAND CONSTANTS
// ---------------------------------------------

const BRAND = {
  primary: "#315C45",
  background: "#FFF9F0",
  accent: "#D98B45",
  text: "#30352F",
  muted: "#6B716B",
  white: "#FFFFFF",
  border: "#E8E3DA",
};

// ---------------------------------------------
// 2. HELPER FUNCTIONS
// ---------------------------------------------

const formatDate = (date: Date): string => {
  return new Date(date).toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  });
};

// Escape HTML to safely display user-provided values
const escapeHtml = (value: string): string => {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
};

// ---------------------------------------------
// 3. REUSABLE EMAIL LAYOUT
// ---------------------------------------------

const emailLayout = ({
  title,
  content,
}: {
  title: string;
  content: string;
}): string => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>

<body style="margin:0;padding:0;background-color:${BRAND.background};font-family:Arial,Helvetica,sans-serif;color:${BRAND.text};">

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
    style="background-color:${BRAND.background};padding:30px 12px;">
    <tr>
      <td align="center">

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
          style="width:100%;max-width:600px;background-color:${BRAND.white};border-radius:12px;overflow:hidden;">

          <!-- HEADER -->
          <tr>
            <td align="center" style="background-color:${BRAND.primary};padding:30px 20px;">

              <h1 style="margin:0;font-size:26px;line-height:1.4;color:${BRAND.white};font-weight:bold;">
                ${ENV_CONFIG.APP_NAME}
              </h1>

              <p style="margin:8px 0 0;font-size:13px;color:#F1EDE5;">
                Good food. A little closer to home.
              </p>

            </td>
          </tr>

          <!-- EMAIL CONTENT -->
          <tr>
            <td style="padding:36px 28px;">
              ${content}
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td align="center" style="background-color:#F5F1E9;padding:22px 20px;">

              <p style="margin:0;font-size:13px;color:${BRAND.muted};line-height:1.6;">
                Made with care by ${ENV_CONFIG.APP_NAME}
              </p>

              <p style="margin:10px 0 0;font-size:12px;color:${BRAND.muted};">
                &copy; ${new Date().getFullYear()} ${ENV_CONFIG.APP_NAME}. All rights reserved.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;
};

// ---------------------------------------------
// 4. REUSABLE BUTTON
// ---------------------------------------------

const emailButton = ({
  text,
  url,
}: {
  text: string;
  url: string;
}): string => {
  return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"
  style="margin:30px auto;">
  <tr>
    <td align="center" bgcolor="${BRAND.primary}" style="border-radius:6px;">

      <a href="${url}"
        target="_blank"
        style="display:inline-block;padding:14px 28px;font-size:15px;font-weight:bold;color:${BRAND.white};text-decoration:none;border-radius:6px;">
        ${text}
      </a>

    </td>
  </tr>
</table>
`;
};

// ---------------------------------------------
// 5. ACCOUNT CREATED EMAIL
// ---------------------------------------------

export const accountCreatedHtml = ({
  full_name,
  createdAt,
  email,
}: {
  full_name: string;
  createdAt: Date;
  email: string;
}): string => {
  const safeName = escapeHtml(full_name);
  const safeEmail = escapeHtml(email);

  const content = `
    <h2 style="margin:0 0 20px;font-size:24px;color:${BRAND.primary};">
      Welcome to Ghar Ko Khana! 🍲
    </h2>

    <p style="font-size:16px;line-height:1.8;margin:0 0 16px;">
      Hello ${safeName},
    </p>

    <p style="font-size:15px;line-height:1.8;color:${BRAND.text};margin:0 0 18px;">
      We're happy to have you here!
    </p>

    <p style="font-size:15px;line-height:1.8;color:${BRAND.text};margin:0 0 24px;">
      Finding comforting, home-style meals while living away from home
      shouldn't be difficult. We're here to help make your everyday food
      routine easier by connecting you with local kitchens and meal options.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
      style="background-color:${BRAND.background};border:1px solid ${BRAND.border};border-radius:8px;margin:24px 0;">
      <tr>
        <td style="padding:20px;">

          <h3 style="margin:0 0 16px;color:${BRAND.primary};font-size:16px;">
            Your Account Details
          </h3>

          <p style="margin:0 0 12px;font-size:14px;line-height:1.6;">
            <strong>Name:</strong><br />
            ${safeName}
          </p>

          <p style="margin:0 0 12px;font-size:14px;line-height:1.6;">
            <strong>Email:</strong><br />
            ${safeEmail}
          </p>

          <p style="margin:0;font-size:14px;line-height:1.6;">
            <strong>Joined:</strong><br />
            ${formatDate(createdAt)}
          </p>

        </td>
      </tr>
    </table>

    <p style="font-size:15px;line-height:1.8;margin:0;">
      Your account is ready! Explore meal packages, discover local kitchens,
      and find meals that fit your routine.
    </p>

    ${emailButton({
      text: "Explore Meal Packages",
      url: `${ENV_CONFIG.FRONT_END_URL}/dashboard`,
    })}

    <p style="font-size:14px;line-height:1.8;color:${BRAND.muted};margin:24px 0 0;">
      If you didn't create this account, please contact our support team.
    </p>

    <p style="font-size:14px;line-height:1.8;margin:28px 0 0;">
      Warm regards,<br />
      <strong style="color:${BRAND.primary};">Team ${ENV_CONFIG.APP_NAME}</strong>
    </p>
  `;

  return emailLayout({
    title: "Welcome to Ghar Ko Khana",
    content,
  });
};


//6. EMAIL VERIFICATION

export const emailVerificationHtml= ({
  full_name,
  verificationUrl,


}:{
  full_name:string,
  verificationUrl:string,
}):string=>{
  const safeName = escapeHtml(full_name)
  
const content = `
  <h2>Verify Your Email Address</h2>

  <p>Hello ${safeName},</p>

  <p>
    Thank you for registering with Ghar Ko Khana.
    Please verify your email address to activate your account.
  </p>

  ${emailButton({
    text: "Verify My Email",
    url: verificationUrl,
  })}

  <p>
    This verification link expires in 15 minutes.
  </p>
`;
return emailLayout({
  title: "Verify Your Email Address",
  content,
});
  




}



// ---------------------------------------------
// 7. NEW LOGIN DETECTED EMAIL
// ---------------------------------------------

export const newLoginDetectedHtml = ({
  full_name,
  email,
  loginTime,
  device,
}: {
  full_name: string;
  email: string;
  loginTime: Date;
  device: string;
}): string => {
  const safeName = escapeHtml(full_name);
  const safeEmail = escapeHtml(email);
  const safeDevice = escapeHtml(device);

  const content = `
    <h2 style="margin:0 0 20px;font-size:22px;color:${BRAND.primary};">
      New Login Detected
    </h2>

    <p style="font-size:15px;line-height:1.8;margin:0 0 16px;">
      Hello ${safeName},
    </p>

    <p style="font-size:15px;line-height:1.8;margin:0 0 22px;">
      We noticed a new login to your ${ENV_CONFIG.APP_NAME} account.
      If this was you, no further action is required.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
      style="background-color:${BRAND.background};border:1px solid ${BRAND.border};border-radius:8px;margin:24px 0;">
      <tr>
        <td style="padding:20px;">

          <h3 style="margin:0 0 16px;color:${BRAND.primary};font-size:16px;">
            Login Details
          </h3>

          <p style="margin:0 0 12px;font-size:14px;line-height:1.6;">
            <strong>Account:</strong><br />
            ${safeEmail}
          </p>

          <p style="margin:0 0 12px;font-size:14px;line-height:1.6;">
            <strong>Login Time:</strong><br />
            ${formatDate(loginTime)}
          </p>

          <p style="margin:0;font-size:14px;line-height:1.6;">
            <strong>Device:</strong><br />
            ${safeDevice}
          </p>

        </td>
      </tr>
    </table>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
      style="background-color:#FFF5E8;border-left:4px solid ${BRAND.accent};margin:24px 0;">
      <tr>
        <td style="padding:16px;">

          <strong style="font-size:14px;color:${BRAND.text};">
            Didn't recognize this login?
          </strong>

          <p style="font-size:14px;line-height:1.7;color:${BRAND.muted};margin:8px 0 0;">
            If this wasn't you, we recommend changing your password immediately
            to protect your account.
          </p>

        </td>
      </tr>
    </table>

    ${emailButton({
      text: "Secure My Account",
      url: `${ENV_CONFIG.FRONT_END_URL}/auth/change-password`,
    })}

    <p style="font-size:14px;line-height:1.8;color:${BRAND.muted};margin:20px 0 0;">
      If this was your login, you can safely ignore this email.
    </p>

    <p style="font-size:14px;line-height:1.8;margin:28px 0 0;">
      Regards,<br />
      <strong style="color:${BRAND.primary};">Team ${ENV_CONFIG.APP_NAME}</strong>
    </p>
  `;

  return emailLayout({
    title: "New Login Detected",
    content,
  });
};
