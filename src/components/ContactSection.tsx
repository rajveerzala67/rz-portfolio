import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xeewzrza';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface SubmitStatus {
  type: 'success' | 'error';
  text: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitStatus(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { errors?: Array<{ message?: string }> }
        | null;

      if (response.ok) {
        setForm({ name: '', email: '', subject: '', message: '' });
        setSubmitStatus({
          type: 'success',
          text: 'Dispatch transmitted successfully! Thank you for reaching out — I will respond shortly.',
        });
      } else {
        const apiError = data?.errors?.map((err) => err.message).filter(Boolean).join(', ');
        setSubmitStatus({
          type: 'error',
          text:
            apiError ||
            `Transmission failed (HTTP ${response.status}). Please try again or email ${PORTFOLIO.links.email} directly.`,
        });
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        text: `Network error while transmitting. Please check your connection or email ${PORTFOLIO.links.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.links.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <section id="connect" className="portfolio-section portfolio-section--connect">
      <div className="section-shell">
        <div className="section-header" data-reveal="header">
          <div className="section-header__meta">
            <span className="section-eyebrow">04 / JOIN THE TEAM</span>
            <span className="section-telemetry-pill">PIT RADIO // DIRECT CHANNEL</span>
          </div>
          <h2 className="section-title">LET&apos;S BUILD SOMETHING THAT MATTERS.</h2>
          <p className="section-desc">
            Open to opportunities, collaborations, internships and exciting engineering challenges.
          </p>
        </div>

        <div className="connect-grid">
          {/* Direct Channels */}
          <div className="connect-channels" data-reveal="card">
            <div className="connect-channel-card">
              <span className="connect-channel-card__label">DIRECT EMAIL</span>
              <a href={`mailto:${PORTFOLIO.links.email}`} className="connect-channel-card__val">
                <Mail size={18} aria-hidden="true" />
                <span>{PORTFOLIO.links.email}</span>
              </a>
              <button type="button" className="connect-copy-btn" onClick={copyEmail}>
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedEmail ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL ADDRESS'}</span>
              </button>
            </div>

            <div className="connect-links-grid">
              <a
                href={PORTFOLIO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="connect-tile"
              >
                <Linkedin size={20} aria-hidden="true" />
                <div>
                  <strong>LINKEDIN</strong>
                  <span>Connect professionally</span>
                </div>
              </a>

              <a
                href={PORTFOLIO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="connect-tile"
              >
                <Github size={20} aria-hidden="true" />
                <div>
                  <strong>GITHUB</strong>
                  <span>@rajveerzala67</span>
                </div>
              </a>

              <a
                href={PORTFOLIO.links.resumePdf}
                download={PORTFOLIO.links.resumeFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="connect-tile connect-tile--red"
              >
                <Download size={20} aria-hidden="true" />
                <div>
                  <strong>RESUME PDF</strong>
                  <span>Download CV</span>
                </div>
              </a>
            </div>
          </div>

          {/* Direct Formspree Contact Form */}
          <form className="connect-form" onSubmit={handleSubmit} noValidate data-reveal="card">
            <div className="connect-form__head">
              <span>TEAM DISPATCH // COMPOSE MESSAGE</span>
              <small>DIRECT DISPATCH</small>
            </div>

            <div className="connect-form__row">
              <div className="field-group">
                <label htmlFor="contact-name">NAME</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((s) => ({ ...s, name: e.target.value }));
                    if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                />
                {errors.name && (
                  <span id="err-name" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="contact-email">EMAIL</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((s) => ({ ...s, email: e.target.value }));
                    if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                  }}
                  placeholder="you@domain.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email && (
                  <span id="err-email" className="field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="contact-subject">SUBJECT</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) => {
                  setForm((s) => ({ ...s, subject: e.target.value }));
                  if (errors.subject) setErrors((er) => ({ ...er, subject: undefined }));
                }}
                placeholder="Internship / Collaboration / Engineering Inquiry"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'err-subject' : undefined}
              />
              {errors.subject && (
                <span id="err-subject" className="field-error" role="alert">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm((s) => ({ ...s, message: e.target.value }));
                  if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                }}
                placeholder="Tell me about your project, team, or role..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'err-message' : undefined}
              />
              {errors.message && (
                <span id="err-message" className="field-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="f1-btn f1-btn--primary connect-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 size={16} className="connect-submit__spinner" aria-hidden="true" />
              ) : (
                <Send size={16} aria-hidden="true" />
              )}
              <span>{isSubmitting ? 'TRANSMITTING...' : 'SEND DISPATCH'}</span>
            </button>

            {submitStatus && (
              <p
                className={`connect-handoff-note connect-handoff-note--${submitStatus.type}`}
                role={submitStatus.type === 'error' ? 'alert' : 'status'}
              >
                {submitStatus.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

