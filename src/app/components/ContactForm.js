'use client';
import { useRef, useState } from "react";

const PROJECT_TYPES = [
  "Picture Book Illustration",
  "Book Cover",
  "Commission",
  "Collaboration",
  "Other",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  projectType: "",
  socialOrWebsite: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [feedback, setFeedback] = useState(null);
  const isSubmittingRef = useRef(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "error") {
      setStatus("idle");
      setFeedback(null);
    }
  };

  const validate = () => {
    if (!form.name.trim()) return "Please enter your name.";
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (!form.projectType) return "Please select a project type.";
    if (!form.message.trim()) return "Please tell me a little about your project.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const validationError = validate();
    if (validationError) {
      setStatus("error");
      setFeedback({ message: validationError });
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_FORM_API_KEY;
    if (!accessKey) {
      setStatus("error");
      setFeedback({
        message: "The contact form is not configured right now. Please ",
        includeEmailLink: true,
      });
      return;
    }

    const formElement = e.currentTarget;
    const honeypotChecked = Boolean(formElement.elements.botcheck?.checked);

    isSubmittingRef.current = true;
    setStatus("submitting");
    setFeedback(null);

    try {
      const payload = {
        access_key: accessKey,
        subject: `New Portfolio Inquiry: ${form.projectType} - ${form.name.trim()}`,
        from_name: "Karan Sketchbook Portfolio",
        name: form.name.trim(),
        email: form.email.trim(),
        project_type: form.projectType,
        instagram_or_website: form.socialOrWebsite.trim() || "Not provided",
        message: form.message.trim(),
        botcheck: honeypotChecked,
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setFeedback({
          message: "Thank you for reaching out! Your message has been sent, and I'll get back to you soon.",
        });
        setForm(INITIAL_FORM);
        formElement.reset();
      } else {
        setStatus("error");
        setFeedback(
          result.message
            ? { message: result.message }
            : {
                message: "Something went wrong while sending your message. Please try again or ",
                includeEmailLink: true,
              }
        );
      }
    } catch {
      setStatus("error");
      setFeedback({
        message: "Unable to send right now. Please check your connection or ",
        includeEmailLink: true,
      });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const fieldClass =
    "w-full border border-gray-300 bg-white px-3 py-1.5 text-xl leading-tight text-black placeholder:text-gray-400 focus:border-black focus:outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      {/* Honeypot spam trap for bots */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div>
        <label htmlFor="contact-name" className="block mb-0.5 text-xl leading-tight">
          Name <span className="text-gray-500">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          autoComplete="name"
          placeholder="Your name"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block mb-0.5 text-xl leading-tight">
          Email <span className="text-gray-500">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="email"
          placeholder="Your email address"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="contact-project-type" className="block mb-0.5 text-xl leading-tight">
          Project type <span className="text-gray-500">*</span>
        </label>
        <select
          id="contact-project-type"
          name="projectType"
          value={form.projectType}
          onChange={handleChange}
          required
          className={fieldClass}
        >
          <option value="" disabled>
            Choose a project type
          </option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-social" className="block mb-0.5 text-xl leading-tight">
          Instagram or website <span className="text-base text-gray-500">(optional)</span>
        </label>
        <input
          id="contact-social"
          type="text"
          name="socialOrWebsite"
          value={form.socialOrWebsite}
          onChange={handleChange}
          placeholder="Instagram handle or website link"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block mb-0.5 text-xl leading-tight">
          Message <span className="text-gray-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          required
          placeholder="Share a bit about your story, timeline, or idea..."
          className={fieldClass}
        />
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto px-8 py-2 bg-black text-white text-xl leading-tight tracking-wide hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>
      </div>

      {feedback && (
        <p
          role="status"
          aria-live="polite"
          className={`text-lg leading-tight pt-0.5 ${
            status === "success" ? "text-black" : "text-red-700"
          }`}
        >
          {feedback.message}
          {feedback.includeEmailLink && (
            <>
              <a
                href="mailto:karansketchbook@gmail.com"
                className="underline underline-offset-4 hover:text-red-900"
              >
                email me directly
              </a>
              .
            </>
          )}
        </p>
      )}
    </form>
  );
}
