import React from 'react';
import { motion as Motion } from 'framer-motion';

const highlights = [
  { label: 'Focus', value: 'Full-stack web apps' },
  { label: 'Learning', value: 'MERN and modern UI' },
  { label: 'Style', value: 'Clean code, useful design' },
];

const About = () => {
  return (
    <Motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75 }}
      className="px-4 py-24 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">About</p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl">A developer who cares about the whole product.</h2>
          </div>

          <div className="space-y-6 text-slate-300">
            <p className="text-lg leading-8">
              I am a MERN stack developer and GIET student building full-stack applications with clean code, modern interfaces, and scalable backend solutions.
            </p>
            <p className="leading-7">
              I enjoy turning ideas into responsive products, from the visual details users touch to the APIs and data models that keep everything reliable behind the scenes.
            </p>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <Motion.div
                  key={item.label}
                  whileHover={{ y: -4 }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-5 shadow-lg shadow-black/10"
                >
                  <p className="text-sm font-semibold text-cyan-200">{item.label}</p>
                  <p className="mt-2 text-base font-bold text-white">{item.value}</p>
                </Motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            ['Frontend', 'React components, responsive layouts, stateful interfaces, and Tailwind CSS systems.'],
            ['Backend', 'Node.js, Express APIs, MongoDB data models, authentication, and app structure.'],
            ['Workflow', 'Git, debugging, deployment basics, performance polish, and steady iteration.'],
          ].map(([title, text]) => (
            <Motion.div
              key={title}
              whileHover={{ y: -6 }}
              className="rounded-xl border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20 transition"
            >
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{text}</p>
            </Motion.div>
          ))}
        </div>
      </div>
    </Motion.section>
  );
};

export default About;
