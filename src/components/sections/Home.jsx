import React from 'react';
import { motion as Motion } from 'framer-motion';

const Home = () => {
  return (
    <Motion.section
      id="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9 }}
      className="relative min-h-screen overflow-hidden px-4 pt-12 text-white sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <Motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="max-w-3xl"
        >
          <p className="mb-5 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
            MERN Stack Developer
          </p>
          <h1 className="text-5xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
            Building clean, fast, modern web apps.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Hi, I&apos;m Nitish Kumar Behera. I create responsive interfaces, full-stack features, and polished user experiences with React, Node.js, and modern tooling.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-400/20 transition hover:bg-cyan-300"
            >
              View Projects
            </Motion.button>
            <Motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Contact Me
            </Motion.button>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {['React', 'Node.js', 'Express.js', 'MongoDB'].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-center text-sm font-semibold text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </Motion.div>

        <Motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto w-full max-w-md"
        >
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-black/40">
            <img
              src="/profile.jpg"
              alt="Nitish Kumar Behera"
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
            <div className="absolute -bottom-5 left-6 right-6 rounded-xl border border-white/10 bg-slate-950/90 p-4 shadow-xl shadow-black/30 backdrop-blur">
              <p className="text-sm font-semibold text-white">Available for web development projects</p>
              <p className="mt-1 text-xs text-slate-400">Frontend, backend, and portfolio-ready interfaces</p>
            </div>
          </div>
        </Motion.div>
      </div>
    </Motion.section>
  );
};

export default Home;
