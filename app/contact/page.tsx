'use client';

import { useState } from 'react';
import { ScrollReveal } from '@/components/scroll-reveal';

const ROLES = ['S&T Analyst', 'Contracting Officer', 'Innovation Leader / Program Manager', 'Researcher / Academic', 'Investor / VC', 'Other'];

const STEPS = [
  { step: '01', title: 'Intake Review', desc: 'Your access request is reviewed within 1 business day.' },
  { step: '02', title: 'Scoped Demo', desc: 'A 45-minute Casimir Intelligence demonstration tailored to your S&T domain.' },
  { step: '03', title: 'Pilot Access', desc: 'Qualifying organizations receive 30-day pilot access to the full platform.' },
];

interface FormState {
  name: string;
  org: string;
  role: string;
  email: string;
  message: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: '', org: '', role: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? 'Submission failed.');
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section data-surface="dark" className="relative pt-36 pb-24 px-6 lg:px-10 text-center" style={{ background: '#0B132B' }}>
        <div className="grid-bg absolute inset-0 opacity-40 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <ScrollReveal>
            <div className="eyebrow text-center">Request Access · Casimir Intelligence</div>
            <h1
              className="font-extrabold text-[#F8FAFC] mb-5"
              style={{ fontSize: 'clamp(36px,4.5vw,60px)', fontFamily: 'var(--font-inter), Inter, sans-serif', letterSpacing: '-0.03em', lineHeight: 1.1 }}
            >
              Access Casimir Intelligence.
            </h1>
            <p className="text-lg" style={{ color: '#D3D7DF', fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif', lineHeight: 1.7 }}>
              Complete this form and the Casimir Systems team will reach out within one business day to schedule a platform demonstration.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Form */}
      <section data-surface="light" className="py-24 lg:py-28 px-6 lg:px-10" style={{ background: '#F3F5F8' }}>
        <div className="max-w-4xl mx-auto grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16 items-start">
          {/* Left sidebar */}
          <div>
            <h2 className="text-[18px] font-bold text-[#0B132B] mb-6" style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}>
              What to expect
            </h2>
            {STEPS.map((s) => (
              <div key={s.step} className="flex gap-4 mb-7">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-[12px] font-semibold text-[#FAFCFF] mono-metric"
                  style={{ background: '#0B132B' }}
                >
                  {s.step}
                </div>
                <div>
                  <div className="text-[14px] font-semibold text-[#171B23] mb-1" style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}>
                    {s.title}
                  </div>
                  <div className="text-[13.5px] text-[#575D68]" style={{ fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif', lineHeight: 1.6 }}>
                    {s.desc}
                  </div>
                </div>
              </div>
            ))}
            <div
              className="rounded-2xl p-5 text-[12.5px] text-[#171B23]"
              style={{
                background: 'var(--cs-elev-2)',
                border: '1px solid rgba(37, 99, 235, 0.2)',
                fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif',
                lineHeight: 1.65,
              }}
            >
              All information provided is handled under CUI/FOUO handling practices by Casimir Systems, LLC. This form does not transmit classified information.
            </div>
          </div>

          {/* Form card */}
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div
                className="rounded-3xl p-8 sm:p-10"
                style={{
                  background: '#FAFCFF',
                  border: '1px solid #E0E2E5',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                {/* Text fields */}
                {([
                  { id: 'name' as keyof FormState, label: 'Full Name', type: 'text', placeholder: 'Dr. Jane Smith', required: true },
                  { id: 'org' as keyof FormState, label: 'Organization', type: 'text', placeholder: 'U.S. Space Force, Task Force Futures', required: true },
                  { id: 'email' as keyof FormState, label: 'Government or Institutional Email', type: 'email', placeholder: 'jane.smith@spaceforce.mil', required: true },
                ]).map((field) => (
                  <div key={field.id} className="mb-5">
                    <label
                      htmlFor={`contact-${field.id}`}
                      className="block text-[13px] font-semibold text-[#171B23] mb-2"
                      style={{ fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif' }}
                    >
                      {field.label} {field.required && <span style={{ color: '#B9273F' }}>*</span>}
                    </label>
                    <input
                      id={`contact-${field.id}`}
                      type={field.type}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={form[field.id]}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                      className="input-kinetic"
                    />
                  </div>
                ))}

                {/* Role select */}
                <div className="mb-5">
                  <label
                    htmlFor="contact-role"
                    className="block text-[13px] font-semibold text-[#171B23] mb-2"
                    style={{ fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif' }}
                  >
                    Role <span style={{ color: '#B9273F' }}>*</span>
                  </label>
                  <select
                    id="contact-role"
                    required
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="input-kinetic"
                  >
                    <option value="">Select your role…</option>
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="mb-7">
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-semibold text-[#171B23] mb-2"
                    style={{ fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif' }}
                  >
                    How can we help? <span className="font-normal text-[#575D68]">(optional)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us about your S&T focus area, upcoming SBIR topics, or decision-support requirements…"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="textarea-kinetic"
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="mb-5 rounded-2xl px-4 py-3 text-[13px] font-medium"
                    style={{ background: '#F3E7EC', border: '1px solid rgba(185, 39, 63, 0.28)', color: '#822335' }}
                  >
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full justify-center py-3.5 text-[15px]"
                  style={{
                    opacity: submitting ? 0.7 : 1,
                    cursor: submitting ? 'not-allowed' : 'pointer',
                  }}
                >
                  {submitting ? 'Submitting…' : 'Request Access to Casimir Intelligence'}
                </button>
              </div>
            </form>
          ) : (
            <div
              className="rounded-3xl p-12 text-center"
              style={{ background: '#FAFCFF', border: '1px solid #E0E2E5', boxShadow: 'var(--shadow-md)' }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: '#E1EFEF', border: '2px solid rgba(0, 124, 90, 0.35)' }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <path d="M5 14l6 6 12-12" stroke="#007C5A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-[22px] font-bold text-[#0B132B] mb-3" style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}>
                Request Received.
              </h3>
              <p className="text-[15px] text-[#575D68]" style={{ fontFamily: 'var(--font-ibm-plex), IBM Plex Sans, sans-serif', lineHeight: 1.7 }}>
                The Casimir Systems team will review your intake and reach out within one business day to schedule a scoped demonstration.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
