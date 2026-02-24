import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Online Ticket Booking System",
    description:
      "A full-stack web application where users can browse events, book tickets, and manage reservations with authentication and secure data handling.",
    tech: ["React", "Tailwind", "Firebase", "MongoDB", "Express"],
    link: "#",
    gradient: "from-blue-500 to-cyan-500",
    image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Restaurant Management App",
    description:
      "A responsive dashboard for managing orders, menus, and reviews. Built with modern UI principles and optimized for performance.",
    tech: ["React", "Tailwind", "Vite", "Firebase"],
    link: "#",
    gradient: "from-purple-500 to-pink-500",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "My own portfolio showcasing projects, skills, and experience with smooth animations, responsive layout, and dark mode support.",
    tech: ["React", "Tailwind", "Framer Motion", "Vercel"],
    link: "#",
    gradient: "from-amber-400 to-orange-500",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 bg-slate-950 overflow-hidden">

      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured <span className="text-gradient">Works</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide max-w-3xl mx-auto">
            A showcase of technical <span className="text-indigo-400">innovation</span> and creative <span className="text-purple-400">problem solving</span>. turning ideas into deployed reality.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>

              <div className="glass h-full rounded-3xl overflow-hidden border border-white/5 flex flex-col relative z-10">

                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                </div>

                <div className="p-8 flex flex-col flex-grow relative">
                  {/* Decorative Gradient Blob within Card Text Area */}
                  <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${project.gradient} rounded-full blur-2xl opacity-10 group-hover:opacity-30 transition duration-500 pointer-events-none`}></div>

                  <div className="mb-4 relative z-20">
                    <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-slate-400 leading-relaxed mb-6 flex-grow font-light z-20 text-sm">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6 z-20">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-slate-300 border border-white/5 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Footer / Links */}
                  <div className="flex items-center justify-between pt-6 border-t border-white/5 z-20 mt-auto">
                    <a
                      href={project.link}
                      className="flex items-center gap-2 text-indigo-400 hover:text-white transition-colors text-sm font-semibold group/link"
                    >
                      Live Demo
                      <FaExternalLinkAlt className="w-3 h-3 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                    </a>
                    <a
                      href={project.link}
                      className="text-slate-500 hover:text-white transition-colors"
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
