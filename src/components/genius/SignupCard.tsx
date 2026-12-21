// Email signup for the weekly US Stablecoin Pulse.
// It reuses the existing useEmailSignup hook (Supabase `email_signups` table),
// so no new newsletter provider is needed. If Supabase isn't configured, the
// card hides itself instead of showing a form that can't submit.

import { useState } from 'react';
import { useEmailSignup } from '../../api';
import { supabase } from '../../api/supabaseClient';

const INDUSTRIES = ['Fintech / payments', 'Bank / treasury', 'Compliance / legal', 'Investor', 'Media', 'Other'];

export function SignupCard() {
  const { submit, isSubmitting, isSuccess, error } = useEmailSignup();
  const [form, setForm] = useState({ full_name: '', email: '', industry: INDUSTRIES[0] });

  if (!supabase) return null;

  return (
    <section className="rounded-xl bg-chrome-800 text-white p-6 sm:p-8 mb-10">
      <h2 className="text-xl font-semibold mb-1">Get the weekly US Stablecoin Pulse</h2>
      <p className="text-sm text-chrome-300 mb-4">Supply, peg events and GENIUS status changes, once a week. Unsubscribe any time.</p>
      {isSuccess ? (
        <p className="text-sm text-gold-400" role="status">Thanks, you're on the list.</p>
      ) : (
        <form
          className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto_auto] gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            submit(form);
          }}
        >
          <label className="sr-only" htmlFor="pulse-name">Name</label>
          <input
            id="pulse-name"
            required
            placeholder="Name"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            className="rounded-lg px-3 py-2 text-chrome-900 bg-white"
          />
          <label className="sr-only" htmlFor="pulse-email">Email</label>
          <input
            id="pulse-email"
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="rounded-lg px-3 py-2 text-chrome-900 bg-white"
          />
          <label className="sr-only" htmlFor="pulse-industry">Industry</label>
          <select
            id="pulse-industry"
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
            className="rounded-lg px-3 py-2 text-chrome-900 bg-white"
          >
            {INDUSTRIES.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-gold-500 hover:bg-gold-400 disabled:opacity-60 px-4 py-2 font-medium text-chrome-900"
          >
            {isSubmitting ? 'Subscribing…' : 'Subscribe'}
          </button>
        </form>
      )}
      {error && <p className="text-sm text-red-300 mt-2" role="alert">{error}</p>}
    </section>
  );
}
