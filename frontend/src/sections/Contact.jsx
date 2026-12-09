import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Send,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import{SiGithub} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "karthikthangaduraik@gmail.com",
    href: "mailto:karthikthangaduraik@gmail.com",
  },
  {
    icon: SiGithub,
    label: "GitHub",
    value: "View my repositories",
    href: "https://github.com/Karthikthangadurai",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/karthikthangadurai/",
  },
];

const inputClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-[#080e1d] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/10";

export default function Contact() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (sending) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message:
          "The contact form is not configured yet. Please email me directly.",
      });
      return;
    }

    setSending(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        { publicKey }
      );

      setStatus({
        type: "success",
        message: "Message sent successfully! Thank you for reaching out.",
      });

      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS submission failed:", error);

      setStatus({
        type: "error",
        message:
          "Your message could not be sent. Please try again or email me directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-transparent px-5 py-24 sm:px-8 lg:px-12"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Let's connect
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Get In <span className="text-blue-400">Touch.</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            Have a job opportunity, project idea, or just want to connect?
            Send me a message. I'd be happy to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact information */}
          <aside className="rounded-2xl border border-white/10 bg-[#0b1224]/80 p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
              <MessageCircle size={24} />
            </div>

            <h3 className="mt-6 text-2xl font-semibold text-white">
              Let's talk about your next idea.
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              I'm interested in frontend and full-stack development
              opportunities where I can contribute, learn, and grow.
            </p>

            <div className="mt-8 space-y-3">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.label === "GitHub" ||
                      item.label === "LinkedIn"
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.label === "GitHub" ||
                      item.label === "LinkedIn"
                        ? "noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-4 rounded-xl border border-white/6 bg-white/2 p-4 transition duration-300 hover:border-blue-400/30 hover:bg-blue-500/5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                      <Icon size={20} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-white">
                        {item.label}
                      </span>
                      <span className="mt-1 block break-all text-xs text-slate-400">
                        {item.value}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-400"
                    />
                  </a>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={16} className="text-blue-400" />
              <span>Chennai, India · Open to opportunities</span>
            </div>
          </aside>

          {/* Contact form */}
          <div className="rounded-2xl border border-white/10 bg-[#0b1224]/80 p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-white">
              Send me a message
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Fill in the details below and I'll get back to you.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-7 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-slate-300"
                  >
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    name="from_name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    minLength={2}
                    maxLength={100}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-slate-300"
                  >
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    name="reply_to"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    maxLength={254}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="text-sm font-medium text-slate-300"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  minLength={3}
                  maxLength={150}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-slate-300"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  minLength={10}
                  maxLength={3000}
                  placeholder="Write your message here..."
                  required
                  className={`${inputClass} resize-y`}
                />
                <p className="mt-2 text-xs text-slate-500">
                  Please provide at least 10 characters.
                </p>
              </div>

              {/* Submission status */}
              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-4 text-sm ${
                    status.type === "success"
                      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                      : "border-red-400/20 bg-red-400/10 text-red-300"
                  }`}
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-400 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? "Sending message..." : "Send Message"}
                <Send
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-xs leading-5 text-slate-500">
                Your message will be sent using the configured email service.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
