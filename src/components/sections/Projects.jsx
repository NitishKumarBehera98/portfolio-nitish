import React from 'react';
import { motion as Motion } from 'framer-motion';

const projects = [
  {
    title: 'BookBazar',
    description: 'A MERN web app where users can buy and sell books online with a clean marketplace experience.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    githubUrl: 'https://github.com/NitishKumarBehera98',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Product browsing, cart flows, authentication, and admin-friendly product management.',
    technologies: ['React', 'Redux', 'JavaScript'],
    githubUrl: 'https://github.com/NitishKumarBehera98/react-ecommerce-app',
  },
  {
    title: 'Task Management App',
    description: 'A focused dashboard for organizing tasks, tracking progress, and managing team workflows.',
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
    githubUrl: 'https://github.com/NitishKumarBehera98',
  },
  {
    title: 'Weather Dashboard',
    description: 'Responsive weather insights with clean city search, current conditions, and forecast views.',
    technologies: ['React', 'API', 'Charts'],
    githubUrl: 'https://github.com/NitishKumarBehera98',
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio built with Vite, React, animations, and a polished dark interface.',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/NitishKumarBehera98/portfolio',
  },
  
  {
    title: 'Chat Application',
    description: 'Real-time rooms, private messaging, and a backend designed around live communication.',
    technologies: ['React', 'Socket.io', 'Express'],
    githubUrl: 'https://github.com/NitishKumarBehera98',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">Projects</p>
            <h2 className="text-4xl font-black md:text-5xl">Featured work with real product thinking.</h2>
          </div>
          <p className="max-w-md leading-7 text-slate-300">
            A collection of full-stack builds focused on useful features, clean UI, and practical architecture.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              whileHover={{ y: -7 }}
              className="group flex min-h-[320px] flex-col rounded-xl border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20 transition hover:border-cyan-300/40"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-500">0{index + 1}</span>
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-lg shadow-cyan-300/50" />
              </div>

              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              <p className="mt-4 flex-1 leading-7 text-slate-300">{project.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-fit items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                View GitHub
              </a>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
