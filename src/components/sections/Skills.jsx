import React from 'react';
import { motion as Motion } from 'framer-motion';

const skills = [
  { name: 'JavaScript', group: 'Language', level: 90 },
  { name: 'React', group: 'Frontend', level: 85 },
  { name: 'Node.js', group: 'Backend', level: 80 },
  { name: 'Express', group: 'Backend', level: 78 },
  { name: 'MongoDB', group: 'Database', level: 72 },
  { name: 'Tailwind CSS', group: 'Styling', level: 88 },
  { name: 'Git', group: 'Workflow', level: 82 },
  { name: 'Python', group: 'Language', level: 75 },
];

const extraSkills = [
  'Responsive Design',
  'REST APIs',
  'Authentication',
  'Deployment',
  'UI Polish',
  'Debugging',
  'Performance',
  'Version Control',
];

const Skills = () => {
  return (
    <section id="skills" className="px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">Skills</p>
          <h2 className="text-4xl font-black md:text-5xl">Tools I use to ship reliable web experiences.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            A practical stack for building modern full-stack apps, with attention to speed, maintainability, and responsive design.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <Motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -6 }}
              className="rounded-xl border border-white/10 bg-slate-900/70 p-5 shadow-xl shadow-black/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{skill.group}</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{skill.name}</h3>
                </div>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm font-bold text-cyan-200">{skill.level}%</span>
              </div>
              <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
                <Motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="h-full rounded-full bg-cyan-400"
                />
              </div>
            </Motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {extraSkills.map((skill) => (
            <Motion.span
              key={skill}
              whileHover={{ y: -2 }}
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-200"
            >
              {skill}
            </Motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
