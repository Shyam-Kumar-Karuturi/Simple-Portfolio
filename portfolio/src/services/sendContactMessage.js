import emailjs from "@emailjs/browser";

// Contact form delivery: FormSubmit first, EmailJS as the backup.
//
// `fields` always has: first_name, last_name, mail_id, subject, message (all trimmed).
// Resolves with the name of the provider that delivered the message,
// rejects only if every provider failed.

const FORMSUBMIT_ID = import.meta.env.REACT_APP_FORMSUBMIT_ID; // your email, or the activation code FormSubmit sends you
const FORMSUBMIT_TIMEOUT_MS = 10000;

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.REACT_APP_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.REACT_APP_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.REACT_APP_EMAILJS_PUBLIC_KEY,
};

// Same subject line as the EmailJS template:
//   Message from - {{first_name}} || {{mail_id}} regarding {{subject}}
const buildSubject = (fields) =>
  `Message from - ${fields.first_name} || ${fields.mail_id} regarding ${fields.subject}`;

async function sendWithFormSubmit(fields) {
  if (!FORMSUBMIT_ID) throw new Error("REACT_APP_FORMSUBMIT_ID is not set");

  // Don't let a hanging request block the EmailJS backup
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FORMSUBMIT_TIMEOUT_MS);

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${FORMSUBMIT_ID.trim()}`, // "@" is valid in a URL path, as in FormSubmit's examples
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          // Keys become the row labels of the email's table
          "First Name": fields.first_name,
          "Last Name": fields.last_name,
          "Mail Id": fields.mail_id,
          Subject: fields.subject,
          Message: fields.message,
          Source: "Space Portfolio contact form",
          // FormSubmit options
          _subject: buildSubject(fields),
          _replyto: fields.mail_id,
          _template: "table",
          _captcha: "false",
        }),
      }
    );

    // FormSubmit can answer 200 with { success: "false", message: "..." }
    // (e.g. before the address is activated), so check the body too.
    const result = await response.json().catch(() => ({}));
    const succeeded = response.ok && String(result.success) === "true";
    if (!succeeded) {
      throw new Error(result.message || `FormSubmit responded with HTTP ${response.status}`);
    }
  } finally {
    clearTimeout(timer);
  }
}

async function sendWithEmailJS(fields) {
  const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;
  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      "EmailJS is not configured: set REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID and REACT_APP_EMAILJS_PUBLIC_KEY"
    );
  }
  // The template's variables are exactly the form field names
  await emailjs.send(serviceId, templateId, fields, { publicKey });
}

const PROVIDERS = [
  { name: "FormSubmit", send: sendWithFormSubmit },
  { name: "EmailJS", send: sendWithEmailJS },
];

export async function sendContactMessage(fields) {
  const errors = [];

  for (const provider of PROVIDERS) {
    try {
      await provider.send(fields);
      return provider.name;
    } catch (error) {
      const reason = error?.name === "AbortError" ? "timed out" : error?.message || error?.text || error;
      errors.push(`${provider.name}: ${reason}`);
      console.warn(`[contact] ${provider.name} failed, trying the next provider.`, reason);
    }
  }

  throw new Error(`All providers failed — ${errors.join(" | ")}`);
}
