import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';

const contactLinks = [
  { label: 'Phone', value: '+91 7978151492', href: 'tel:+917978151492' },
  { label: 'Email', value: 'nitishkb2004@gmail.com', href: 'mailto:nitishkb2004@gmail.com' },
  { label: 'GitHub', value: 'github.com/NitishKumarBehera98', href: 'https://github.com/NitishKumarBehera98' },
  { label: 'LinkedIn', value: 'linkedin.com/in/nitish-kumar-dev', href: 'https://linkedin.com/in/nitish-kumar-dev' },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setFormData({ email: '', message: '' });
    alert('Thank you for your message! I will get back to you soon.');
  };

  return (
    <Motion.section
      id="contact"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75 }}
      className="px-4 py-24 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">Contact</p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl">Let&apos;s build something sharp.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              Have a project idea, collaboration, or opportunity? Send a message and I&apos;ll get back to you.
            </p>

            <div className="mt-10 space-y-3">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block rounded-xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-300/40 hover:bg-white/[0.07]"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{item.label}</span>
                  <span className="mt-2 block font-semibold text-slate-100">{item.value}</span>
                </a>
              ))}
            </div>
          </div>

          <Motion.div
            whileHover={{ y: -4 }}
            className="rounded-xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/30 sm:p-8"
          >
            <h3 className="text-2xl font-bold text-white">Send a message</h3>
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-300">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-white/10 bg-slate-950/80 px-4 py-3 text-white shadow-sm outline-none transition placeholder:text-slate-600 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/10"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full resize-none rounded-lg border border-white/10 bg-slate-950/80 px-4 py-3 text-white shadow-sm outline-none transition placeholder:text-slate-600 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/10"
                  placeholder="Tell me about your project or say hello..."
                />
              </div>

              <Motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-400/20 transition hover:bg-cyan-300"
              >
                Submit Message
              </Motion.button>
            </form>
          </Motion.div>
        </div>
      </div>
    </Motion.section>
  );
};

export default Contact;
