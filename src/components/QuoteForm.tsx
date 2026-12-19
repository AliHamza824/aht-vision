'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { SERVICE_NAMES } from '@/data/services';

const BUDGET_OPTIONS = [
  'Under $500',
  '$500 – $1,500',
  '$1,500 – $5,000',
  '$5,000 – $15,000',
  '$15,000+ / Retainer',
];

export function QuoteForm({ defaultService }: { defaultService?: string }) {
  const matchedService =
    SERVICE_NAMES.find(
      (s) =>
        defaultService &&
        (s.toLowerCase().includes(defaultService.toLowerCase()) ||
          s.toLowerCase().replace(/[^a-z0-9]/g, '') ===
            defaultService.toLowerCase().replace(/[^a-z0-9]/g, ''))
    ) || SERVICE_NAMES[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState(matchedService);
  const [budget, setBudget] = useState('$1,500 – $5,000');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          service_needed: serviceNeeded,
          budget,
          message,
          company_website: companyWebsite,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to submit your request. Please try again.');
        return;
      }
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setError('Network error. Please try again or reach us via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl bg-[#0c0c12] border border-emerald-500/40 p-10 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-emerald-400" />
        </div>
        <h2 className="font-display text-2xl font-black text-white">
          Project Inquiry Received
        </h2>
        <p className="text-zinc-300 text-sm max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to AHT VISION. Our team has logged your request
          and will reply with a tailored roadmap and quote within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 inline-flex items-center justify-center rounded-xl bg-white/10 border border-white/15 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-[#0c0c12] border border-white/10 p-6 sm:p-8 space-y-5 shadow-2xl"
    >
      {/* Honeypot anti-spam trap (hidden from real visitors) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this field empty</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="lead-name" className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
            Full Name *
          </label>
          <input
            id="lead-name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full rounded-xl bg-[#050507] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="lead-email" className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
            Work Email *
          </label>
          <input
            id="lead-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full rounded-xl bg-[#050507] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="lead-phone" className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
            WhatsApp / Phone
          </label>
          <input
            id="lead-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 555 234 5678"
            className="w-full rounded-xl bg-[#050507] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="lead-budget" className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
            Estimated Budget
          </label>
          <select
            id="lead-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl bg-[#050507] border border-white/15 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#0c0c12]">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="lead-service" className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
          Service Needed *
        </label>
        <select
          id="lead-service"
          value={serviceNeeded}
          onChange={(e) => setServiceNeeded(e.target.value)}
          className="w-full rounded-xl bg-[#050507] border border-white/15 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
        >
          {SERVICE_NAMES.map((s) => (
            <option key={s} value={s} className="bg-[#0c0c12]">
              {s}
            </option>
          ))}
          <option value="Full-Stack Bundle (Media + Web + Growth)" className="bg-[#0c0c12]">
            Full-Stack Bundle (Media + Web + Growth)
          </option>
        </select>
      </div>

      <div>
        <label htmlFor="lead-message" className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
          Project Goals & Timeline *
        </label>
        <textarea
          id="lead-message"
          required
          minLength={5}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your brand, deliverables, reference links, and target launch date..."
          className="w-full rounded-xl bg-[#050507] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none resize-y"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-rose-500/15 border border-rose-500/40 px-4 py-3 text-xs font-medium text-rose-200"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 via-violet-600 to-cyan-600 px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-rose-900/30 hover:brightness-110 transition disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Sending Request...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            Request Free Quote
          </>
        )}
      </button>
    </form>
  );
}
