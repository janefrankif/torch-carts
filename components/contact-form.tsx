'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export function ContactForm() {
  const { showToast } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    batchNumber: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setSubmitted(true);
        showToast(data.message || 'Your message has been sent to Torch Carts Support.');
      } else {
        showToast(data?.error || 'Unable to send message right now.');
      }
    } catch {
      showToast('Unable to reach the server right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center space-y-3">
        <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
        <h2 className="text-xl font-bold text-zinc-900">Message Received</h2>
        <p className="text-sm text-zinc-600 max-w-md mx-auto">
          Thank you for reaching out to Torch Carts Support. Our team will respond within 24
          business hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', subject: '', batchNumber: '', message: '' });
          }}
          className="mt-2 inline-block text-xs font-bold text-[#B87D2B] hover:underline"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-xs font-bold text-zinc-700 block">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-bold text-zinc-700 block">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="subject" className="text-xs font-bold text-zinc-700 block">
            Subject *
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            value={formData.subject}
            onChange={handleChange}
            placeholder="Order status, shipping, product question"
            className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="batchNumber" className="text-xs font-bold text-zinc-600 block">
            Order # or Batch COA ID (Optional)
          </label>
          <input
            id="batchNumber"
            name="batchNumber"
            type="text"
            value={formData.batchNumber}
            onChange={handleChange}
            placeholder="e.g. TC-104829"
            className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="text-xs font-bold text-zinc-700 block">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="How can our support team help you?"
          className="w-full bg-white border border-zinc-300 rounded-md px-3.5 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#B87D2B]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.12em] px-6 py-3.5 rounded-md transition-colors inline-flex items-center gap-2 disabled:opacity-50"
      >
        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
        <Send className="w-3.5 h-3.5" />
      </button>
    </form>
  );
}
