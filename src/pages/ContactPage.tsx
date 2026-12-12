import React, { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    kind: 'success' | 'warning' | 'error';
    text: string;
  } | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const emailJsService = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
  const emailJsTemplate = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
  const emailJsAutoReplyTemplate = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID as
    | string
    | undefined;

  const hasEmailJsConfig = Boolean(emailJsService && emailJsTemplate && emailJsPublicKey);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please enter a short subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setStatusMessage(null);
    if (Object.keys(nextErrors).length > 0) return;

    if (!hasEmailJsConfig) {
      setStatusMessage({
        kind: 'warning',
        text: 'Direct EmailJS delivery is not configured in this deployment environment. Please use "Open in Email App" below to send your message to adansuhailch@gmail.com.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const adminRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: emailJsService,
          template_id: emailJsTemplate,
          user_id: emailJsPublicKey,
          template_params: {
            from_name: fullName.trim(),
            from_email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
          },
        }),
      });

      if (!adminRes.ok) {
        throw new Error(`Delivery failed with status ${adminRes.status}`);
      }

      if (emailJsAutoReplyTemplate) {
        const autoRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailJsService,
            template_id: emailJsAutoReplyTemplate,
            user_id: emailJsPublicKey,
            template_params: {
              to_name: fullName.trim(),
              to_email: email.trim(),
              subject: subject.trim(),
            },
          }),
        });

        if (!autoRes.ok) {
          setStatusMessage({
            kind: 'warning',
            text: 'Your message was delivered to Hafiz Muhammad Adan, but the optional confirmation auto-reply email could not be sent.',
          });
          setFullName('');
          setEmail('');
          setSubject('');
          setMessage('');
          return;
        }
      }

      setStatusMessage({
        kind: 'success',
        text: 'Message sent successfully! Thank you for contacting Tag Web.',
      });
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatusMessage({
        kind: 'error',
        text: 'Could not send your message over the network. You can still use "Open in Email App" below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:adansuhailch@gmail.com?subject=${encodeURIComponent(
    subject.trim() || 'Tag Web Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${fullName.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const handleCopyFormatted = async () => {
    const formatted = `To: adansuhailch@gmail.com\nSubject: ${subject}\nFrom: ${fullName} <${email}>\n\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 1800);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div className="mx-auto max-w-[780px] px-4 py-8 sm:px-6">
      <div className="border-b border-[#1e293b] pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64ffda]">
          Get in Touch
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#f8fafc]">Contact Us</h1>
        <p className="mt-2 text-sm text-[#94a3b8]">
          Have feedback, found a bug in a lesson, or want to suggest a topic? Reach out to creator Hafiz Muhammad Adan at{' '}
          <a href="mailto:adansuhailch@gmail.com" className="text-[#64ffda] hover:underline">
            adansuhailch@gmail.com
          </a>
          .
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="card-surface mt-6 space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#f8fafc]">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'err-name' : undefined}
              placeholder="Your name"
              className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder-[#64748b] focus:border-[#64ffda] focus:outline-none"
            />
            {errors.fullName && (
              <p id="err-name" className="mt-1 text-xs text-red-400">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#f8fafc]">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'err-email' : undefined}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder-[#64748b] focus:border-[#64ffda] focus:outline-none"
            />
            {errors.email && (
              <p id="err-email" className="mt-1 text-xs text-red-400">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-[#f8fafc]">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'err-subject' : undefined}
            placeholder="Feedback, bug report, or topic suggestion"
            className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder-[#64748b] focus:border-[#64ffda] focus:outline-none"
          />
          {errors.subject && (
            <p id="err-subject" className="mt-1 text-xs text-red-400">
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-[#f8fafc]">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'err-message' : undefined}
            placeholder="Write your message here..."
            className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder-[#64748b] focus:border-[#64ffda] focus:outline-none"
          />
          {errors.message && (
            <p id="err-message" className="mt-1 text-xs text-red-400">
              {errors.message}
            </p>
          )}
        </div>

        {statusMessage && (
          <div
            role="status"
            className={`rounded-lg border p-3.5 text-xs ${
              statusMessage.kind === 'success'
                ? 'border-[#64ffda]/50 bg-[#64ffda]/10 text-[#64ffda]'
                : statusMessage.kind === 'warning'
                ? 'border-amber-400/50 bg-amber-400/10 text-amber-200'
                : 'border-red-400/50 bg-red-400/10 text-red-300'
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-[#64ffda] px-5 py-2.5 text-xs font-bold text-[#010409] disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{submitting ? 'Sending...' : 'Send Message'}</span>
          </button>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1e293b] bg-[#0d1117] px-4 py-2.5 text-xs font-semibold text-[#f8fafc] hover:border-[#64ffda]"
          >
            <Mail className="h-3.5 w-3.5 text-[#64ffda]" />
            <span>Open in Email App</span>
          </a>

          <button
            type="button"
            onClick={handleCopyFormatted}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1117] px-3.5 py-2.5 text-xs text-[#94a3b8] hover:text-[#f8fafc]"
          >
            {copiedMsg ? <Check className="h-3.5 w-3.5 text-[#64ffda]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedMsg ? 'Copied' : 'Copy Message'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
