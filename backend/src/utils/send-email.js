const { Resend } = require("resend");
const { env } = require("../config/env");

const resend = new Resend(env.RESEND_API_KEY);

const sendEmail = async ({ to, subject, html }) => {
try {
const result = await resend.emails.send({
from: env.MAIL_FROM_USER,
to,
subject,
html,
});

```
return result;
```

} catch (error) {
console.error("Email sending error:", error);
throw error;
}
};

module.exports = { sendEmail };
