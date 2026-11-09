import { useState, useRef, useCallback, useEffect } from "react";
import emailjs from "@emailjs/browser";
import "../../styles/ContactForm.scss";

const NOTIFICATION_TIMEOUT = 5000;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// EmailJS "Space Portfolio's Gmail Message Generator" template.
// Each key below is a {{variable}} used in that template:
//   Subject:  Message from - {{first_name}} || {{mail_id}} regarding {{subject}}
//   Body:     {{first_name}}, {{last_name}}, {{mail_id}}, {{subject}}, {{message}}
//   Reply To: {{mail_id}}  (so it must be a valid email address)
const TEMPLATE_FIELDS = ["first_name", "last_name", "mail_id", "subject", "message"];

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.REACT_APP_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.REACT_APP_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.REACT_APP_EMAILJS_PUBLIC_KEY,
};

function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [disableSubmit, setDisableSubmit] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const notificationTimer = useRef(null);

  // Clear any pending notification timer on unmount
  useEffect(() => () => clearTimeout(notificationTimer.current), []);

  const showNotification = useCallback((type, message) => {
    clearTimeout(notificationTimer.current); // a new message resets the timer
    setStatus({ type, message });
    notificationTimer.current = setTimeout(
      () => setStatus({ type: "", message: "" }),
      NOTIFICATION_TIMEOUT
    );
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (!formRef.current) return;
    setDisableSubmit(true);

    // Build exactly the variables the EmailJS template expects, trimmed
    const formData = new FormData(formRef.current);
    const templateParams = Object.fromEntries(
      TEMPLATE_FIELDS.map((field) => [field, String(formData.get(field) ?? "").trim()])
    );

    // mail_id is also the template's Reply-To address. Update the inline error on
    // every submit so a stale "invalid email" message never lingers.
    const emailValid = EMAIL_REGEX.test(templateParams.mail_id);
    setEmailError(!emailValid && templateParams.mail_id !== "");

    // `required` lets whitespace-only input through; every template field must have content
    if (TEMPLATE_FIELDS.some((field) => !templateParams[field])) {
      showNotification("error", "Please fill in all the fields.");
      setDisableSubmit(false);
      return;
    }

    if (!emailValid) {
      setDisableSubmit(false);
      return;
    }

    const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;
    if (!serviceId || !templateId || !publicKey) {
      console.error(
        "EmailJS is not configured: set REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID and REACT_APP_EMAILJS_PUBLIC_KEY in .env"
      );
      showNotification("error", "Something went wrong! Please try again later.");
      setDisableSubmit(false);
      return;
    }

    const fullName = `${templateParams.first_name} ${templateParams.last_name}`;

    try {
      await emailjs.send(serviceId, templateId, templateParams, { publicKey });
      showNotification("success", `Thank you, ${fullName}! Your message has been sent.`);
      formRef.current.reset();
    } catch {
      showNotification("error", "Something went wrong! Please try again later.");
    } finally {
      setDisableSubmit(false);
    }
  };

  return (
    <div className="w-full bg-transparent transition-all rounded-2xl">
      <div
        className="flex flex-col h-full bg-transparent transition-all rounded-3xl w-full p-2 project-card"
        style={{ transform: "scale(0.985)" }}
      >
        {/* Notification */}
        {status.type && (
          <div className="fixed inset-0 flex items-end justify-center px-4 py-6 pointer-events-none sm:p-20 sm:items-end sm:justify-end z-50">
            <div
              className={`transition-opacity duration-700 ease-in-out rounded-lg shadow-md p-3 max-w-md w-fit sm:w-auto absolute top-0 m-4 ${status.type === "success" ? "bg-white" : "bg-red-700"
                }`}
            >
              <p
                className={`text-sm leading-5 font-medium ${status.type === "success" ? "text-gray-900" : "text-white"
                  }`}
              >
                {status.message}
              </p>
            </div>
          </div>
        )}

        {/* Contact Form */}
        <div className="w-full absolute md:p-4 flex flex-col">
          <h1 className="text-gray-400 text-3xl dialog comic title w-fit">
            Drop a message :
          </h1>
          <form ref={formRef} onSubmit={sendEmail}>
            <div className="flex flex-col gap-y-8 py-4 w-full mt-3">
              {/* Name Fields */}
              <div className="flex flex-col md:flex-row justify-start space-y-8 md:space-y-0 md:space-x-8">
                <div className="input_wrap w-full md:w-1/2">
                  <input
                    type="text"
                    name="first_name"
                    autoComplete="given-name"
                    required
                    className="text-cyan-100 border-2 border-purple-800 px-6 py-4 bg-transparent w-full cus-field"
                  />
                  <label>First Name*</label>
                </div>
                <div className="input_wrap w-full md:w-1/2">
                  <input
                    type="text"
                    name="last_name"
                    autoComplete="family-name"
                    required
                    className="text-cyan-100 border-2 border-purple-800 px-6 py-4 bg-transparent w-full cus-field"
                  />
                  <label>Last Name*</label>
                </div>
              </div>

              {/* Email Field */}
              <div className="input_wrap">
                <input
                  type="text"
                  name="mail_id"
                  autoComplete="email"
                  inputMode="email"
                  required
                  className={`text-cyan-100 border-2 px-6 py-4 bg-transparent w-full cus-field ${emailError ? "border-red-500" : "border-purple-800"
                    }`}
                />
                <label>Mail ID*</label>
                {emailError && (
                  <p className="text-red-500 text-sm mt-1">
                    Please enter a valid email address
                  </p>
                )}
              </div>

              {/* Subject */}
              <div className="input_wrap">
                <input
                  type="text"
                  name="subject"
                  required
                  className="text-cyan-100 border-2 border-purple-800 px-6 py-4 bg-transparent w-full cus-field"
                />
                <label>Subject Line*</label>
              </div>

              {/* Message */}
              <div className="input_wrap">
                <textarea
                  name="message"
                  required
                  className="text-cyan-100 border-2 border-purple-800 px-6 py-4 bg-transparent w-full h-24 cus-field"
                />
                <label>Message*</label>
              </div>

              {/* Submit Button */}
              <div className="flex flex-row cus-btn justify-between items-center">
                <button
                  type="submit"
                  disabled={disableSubmit}
                  className={`px-6 py-2 rounded-md transition ${disableSubmit
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-purple-700 hover:bg-purple-800 cursor-pointer"
                    }`}
                >
                  {disableSubmit ? "SENDING..." : "SEND"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;
