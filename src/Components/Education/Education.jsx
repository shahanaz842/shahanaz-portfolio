import { motion } from "framer-motion";
import { FaUniversity, FaGraduationCap, FaBookOpen } from "react-icons/fa";

const educationData = [
  {
    degree: "MBA in Finance",
    institute: "Khulna University",
    year: "2014",
    description: "Specialized in corporate finance, investment management, and financial analysis. Developed problem-solving, analytical, and strategic thinking skills applicable across industries.",
    icon: <FaUniversity />,
    color: "from-indigo-500 to-purple-500"
  },
  {
    degree: "Master's in Accounting",
    institute: "National University",
    year: "2010",
    description: "Advanced study in accounting principles and financial management. Built a strong foundation for understanding business processes and data analysis.",
    icon: <FaGraduationCap />,
    color: "from-purple-500 to-pink-500"
  },
  {
    degree: "Honours in Accounting",
    institute: "National University",
    year: "2009",
    description: "Completed undergraduate studies in accounting, gaining foundational knowledge in financial reporting, auditing, and taxation. Developed strong analytical and numerical skills.",
    icon: <FaBookOpen />,
    color: "from-pink-500 to-rose-500"
  },
];

const Education = () => {
  return (
    <section id="education" className="relative py-24 bg-slate-950 overflow-hidden">

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Academic <span className="text-gradient">Foundation</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide max-w-3xl mx-auto">
            The intellectual roots that ground my work. A history of <span className="text-indigo-400">discipline</span>, <span className="text-purple-400">analysis</span>, and lifelong learning.
          </p>
        </motion.div>

        <div className="space-y-8">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group relative"
            >
              {/* Connector Line */}
              {idx !== educationData.length - 1 && (
                <div className="absolute left-8 top-20 bottom-[-32px] w-0.5 bg-gradient-to-b from-indigo-500/30 to-transparent z-0 md:left-10" />
              )}

              <div className="glass p-6 md:p-8 rounded-2xl relative z-10 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:bg-white/5 flex flex-col md:flex-row gap-6 md:items-center">

                {/* Icon Box */}
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${edu.color} p-0.5 shadow-lg shrink-0`}>
                  <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center text-white text-2xl md:text-3xl">
                    {edu.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">{edu.degree}</h3>
                    <span className="text-indigo-400 font-bold text-sm bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20 mt-2 md:mt-0 w-fit">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-lg text-slate-300 font-medium mb-2">{edu.institute}</p>
                  <p className="text-slate-400 font-light leading-relaxed">{edu.description}</p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
