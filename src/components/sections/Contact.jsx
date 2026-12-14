import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Copy, Check, Download, Send, Loader2, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import profile from "../../../data/profile";
import Reveal from "../ui/Reveal";
import { Button, ButtonLink } from "../ui/Button";

const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
// The form only appears when EmailJS is configured, so it can never be shown broken
const formEnabled = Object.values(emailjsConfig).every(Boolean);

const ease = [0.22, 1, 0.36, 1];

const formatTime = (timeZone) =>
  new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }).format(new Date());

function useLocalTime(timeZone) {
  const [time, setTime] = useState(() => formatTime(timeZone));

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(timeZone)), 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ridge px-3.5 py-1.5 text-sm text-haze transition hover:border-marigold hover:text-marigold"
    >
      {copied ? <Check aria-hidden className="size-4 text-leaf" /> : <Copy aria-hidden className="size-4" />}
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}

const fieldClass =
  "mt-1.5 block w-full rounded-xl border border-ridge bg-night px-4 py-3 text-[15.5px] text-snow placeholder:text-dim outline-none transition focus:border-marigold focus:ring-4 focus:ring-marigold/15";

function Field({ label, name, as = "input", ...props }) {
  const Component = as;
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-haze">
        {label}
      </label>
      <Component id={name} name={name} className={fieldClass} {...props} />
    </div>
  );
}

function MessageForm() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const send = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm(emailjsConfig.serviceId, emailjsConfig.templateId, form.current, {
        publicKey: emailjsConfig.publicKey,
      })
      .then(() => {
        setStatus("sent");
        form.current?.reset();
      })
      .catch(() => setStatus("failed"));
  };

  return (
    <form ref={form} onSubmit={send} className="rounded-[1.375rem] border border-ridge bg-raised/70 p-6 sm:p-7">
      <h3 className="type-label text-lg text-snow">Send a message</h3>
      <div className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="user_name" type="text" autoComplete="name" required />
          <Field label="Email" name="user_email" type="email" autoComplete="email" required />
        </div>
        <Field label="Subject" name="subject" type="text" required />
        <Field label="Message" name="message" as="textarea" rows={5} required className={`${fieldClass} resize-y`} />
      </div>

      <Button type="submit" disabled={status === "sending"} className="mt-6 w-full disabled:cursor-wait disabled:opacity-70">
        {status === "sending" ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" />
            Sending
          </>
        ) : (
          <>
            Send message
            <Send aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </>
        )}
      </Button>

      <div aria-live="polite" className="mt-4 empty:mt-0">
        {status === "sent" && (
          <p className="flex items-start gap-2 text-sm text-leaf">
            <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0" />
            Message sent. I&apos;ll reply to the email address you gave.
          </p>
        )}
        {status === "failed" && (
          <p className="flex items-start gap-2 text-sm text-[#ff9b8f]">
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
            <span>
              The message didn&apos;t go through. Email me directly at{" "}
              <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
                {profile.email}
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  );
}

function Contact() {
  const time = useLocalTime(profile.timeZone);

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-16 md:py-24">
      <div className="relative mx-auto max-w-page px-5 sm:px-8 lg:px-10">
        <div className="relative pt-10 md:pt-12">
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px origin-left bg-ridge"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease }}
          />
          <span aria-hidden className="absolute -top-[5px] left-0 size-[11px] rounded-full border-2 border-marigold bg-marigold" />

          <Reveal>
            <h2 id="contact-title" className="type-display max-w-[14ch] text-[clamp(2.6rem,7vw,6rem)] text-snow">
              Have an opportunity? Let&apos;s build something meaningful.
            </h2>
          </Reveal>
        </div>

        <div className={`mt-12 grid gap-12 md:mt-14 ${formEnabled ? "lg:grid-cols-12 lg:gap-14" : ""}`}>
          <Reveal delay={0.06} className={formEnabled ? "lg:col-span-7" : ""}>
            <p className="flex max-w-[56ch] items-start gap-3 text-lg leading-relaxed text-haze">
              <span className="relative mt-2.5 flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-leaf" />
              </span>
              <span>
                <span className="text-snow">{profile.availability}</span>, whether that&apos;s a full-time role or a
                project. Email is the quickest way to reach me.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="type-heading group relative break-all text-[clamp(1.5rem,4.2vw,2.75rem)] text-snow transition-colors hover:text-marigold"
              >
                {profile.email}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-marigold transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </a>
              <CopyEmail />
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={profile.linkedin} external variant="secondary">
                <FaLinkedinIn aria-hidden className="size-4" />
                LinkedIn
              </ButtonLink>
              <ButtonLink href={profile.github} external variant="secondary">
                <FaGithub aria-hidden className="size-4" />
                GitHub
              </ButtonLink>
              <ButtonLink href={profile.resume} download={profile.resumeFileName}>
                <Download aria-hidden className="size-4 transition-transform group-hover:translate-y-0.5" />
                Download CV
              </ButtonLink>
            </div>

            <p className="mt-9 flex items-center gap-2 text-sm text-dim">
              <Clock aria-hidden className="size-4" />
              It&apos;s {time} in Kathmandu ({profile.timeZoneLabel}).
            </p>
          </Reveal>

          {formEnabled && (
            <Reveal delay={0.12} className="lg:col-span-5">
              <MessageForm />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
