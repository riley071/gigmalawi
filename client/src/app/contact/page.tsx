"use client";
// src/app/contact/page.tsx

import SiteLayout from "@/components/SiteLayout";
import { useState } from "react";
import { CheckCircle2, Mail, MessageSquare, Clock } from "lucide-react";

const TOPICS = [
  "General enquiry",
  "Technical support",
  "Billing & payments",
  "Report a user",
  "Partnership",
  "Press & media",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SiteLayout>
      {/* Header */}
      <section className="border-b border-stone-200 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-red-700 mb-4 flex items-center gap-2">
            <span className="w-5 h-px bg-red-700" />
            Get in touch
          </p>
          <h1
            className="text-[clamp(36px,5vw,60px)] font-black tracking-[-2.5px] leading-[1.05] mb-4"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            We'd love to
            <br />
            hear from you.
          </h1>
          <p className="text-[17px] text-stone-500 font-light max-w-lg">
            Our team typically responds within one business day. For urgent
            support, visit our Help Centre.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16 grid lg:grid-cols-[1fr_380px] gap-12">
        {/* Form */}
        <div>
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mb-6">
                <CheckCircle2 size={28} className="text-green-600" />
              </div>
              <h2
                className="text-[24px] font-black tracking-tight mb-3"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Message received
              </h2>
              <p className="text-[15px] text-stone-500 font-light max-w-sm">
                Thanks for reaching out. We'll get back to you within one
                business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                    Full name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Chisomo Banda"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                    Email address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                  Topic
                </label>
                <select
                  required
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 text-[14.5px] text-[#111110] outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
                >
                  <option value="">Select a topic…</option>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[12.5px] font-semibold text-stone-500 mb-1.5 tracking-wide">
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  placeholder="Describe your question or issue in as much detail as possible…"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full bg-white border border-stone-200 rounded-[10px] px-4 py-3 text-[14.5px] text-[#111110] placeholder-stone-300 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-red-700 hover:bg-red-800 text-white rounded-[10px] text-[15px] font-semibold transition-all"
              >
                Send message
              </button>
            </form>
          )}
        </div>

        {/* Sidebar info */}
        <div className="space-y-4">
          {[
            {
              icon: <Mail size={18} className="text-red-700" />,
              title: "Email us",
              desc: "hello@gigmalawi.com",
              sub: "For general enquiries",
            },
            {
              icon: <MessageSquare size={18} className="text-red-700" />,
              title: "Support",
              desc: "support@gigmalawi.com",
              sub: "For technical help",
            },
            {
              icon: <Clock size={18} className="text-red-700" />,
              title: "Response time",
              desc: "Within 1 business day",
              sub: "Mon–Fri, 8am–6pm CAT",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white border border-stone-200 rounded-[16px] p-5 flex gap-4 items-start"
            >
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-[14px] font-bold tracking-tight text-[#111110]">
                  {item.title}
                </p>
                <p className="text-[13.5px] text-stone-600 mt-0.5">
                  {item.desc}
                </p>
                <p className="text-[12px] text-stone-400 mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}

          <div className="bg-[#111110] rounded-[16px] p-6">
            <p className="text-[13px] font-semibold text-white mb-2">
              Need help fast?
            </p>
            <p className="text-[13px] text-white/45 font-light mb-4">
              Our Help Centre has answers to the most common questions.
            </p>
            <a
              href="/help"
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-red-400 hover:text-red-300"
            >
              Visit Help Centre →
            </a>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
