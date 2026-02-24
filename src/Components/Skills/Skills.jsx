import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaDatabase, FaCloud, FaLaptopCode, FaCloudflare, FaCode, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiTailwindcss, SiVite, SiFirebase, SiNetlify, SiVercel, SiExpress, SiJavascript, SiHtml5, SiCss3 } from "react-icons/si";

const skillsData = [
  {
    category: "Frontend",
    icon: <FaCode className="w-6 h-6 text-indigo-400" />,
    skills: [
      { name: "React", icon: <FaReact className="w-8 h-8 text-blue-500" /> },
      { name: "Tailwind", icon: <SiTailwindcss className="w-8 h-8 text-teal-400" /> },
      { name: "Vite", icon: <SiVite className="w-8 h-8 text-purple-500" /> },
      { name: "JavaScript", icon: <SiJavascript className="w-8 h-8 text-yellow-500" /> },
    ],
  },
  {
    category: "Backend & Database",
    icon: <FaDatabase className="w-6 h-6 text-purple-400" />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="w-8 h-8 text-green-500" /> },
      { name: "Express", icon: <SiExpress className="w-8 h-8 text-slate-400" /> },
      { name: "MongoDB", icon: <FaDatabase className="w-8 h-8 text-green-600" /> },
      { name: "Firebase", icon: <SiFirebase className="w-8 h-8 text-orange-400" /> },
    ],
  },
  {
    category: "Deployment & Tools",
    icon: <FaCloud className="w-6 h-6 text-pink-400" />,
    skills: [
      { name: "GitHub", icon: <FaGithub className="w-8 h-8 text-white" /> },
      { name: "Netlify", icon: <SiNetlify className="w-8 h-8 text-teal-300" /> },
      { name: "Vercel", icon: <SiVercel className="w-8 h-8 text-white" /> },
      { name: "Cloudflare", icon: <FaCloudflare className="w-8 h-8 text-orange-500" /> },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-24 bg-slate-950 overflow-hidden">

      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-[100%] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Technical <span className="text-gradient">Proficiency</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide max-w-3xl mx-auto">
            A curated set of tools for building <span className="text-indigo-400">exceptional</span> digital experiences. Mastering the modern web stack with precision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="glass p-8 rounded-3xl relative group overflow-hidden border border-white/5 hover:border-white/10 transition-colors duration-500"
            >
              {/* Card Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-indigo-500/50 transition-colors duration-500">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">{category.category}</h3>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-slate-900/50 hover:bg-slate-800/80 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 cursor-pointer"
                  >
                    <div className="transform transition-transform duration-500 group-hover:rotate-[360deg] shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                      {skill.icon}
                    </div>
                    <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
                  </motion.div>
                ))}
              </div>

              {/* Decorative Corner Gradient */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-indigo-500/20 to-purple-500/0 rounded-full blur-2xl group-hover:from-indigo-500/40 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
