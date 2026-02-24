import { motion } from "framer-motion";
import { FaBriefcase, FaLandmark, FaUserTie } from "react-icons/fa";

const careerData = [
  {
    role: "Private Commercial Bank Employee",
    company: "IFIC Bank Ltd.",
    period: "2014 – 2021",
    description: "During my 8-year tenure, I mastered financial operations, risk management, and client relations. This experience instilled in me an unshakeable work ethic, attention to detail, and the ability to thrive in high-pressure environments—skills I now bring to software engineering.",
    icon: <FaLandmark />,
    color: "from-indigo-500 to-blue-500"
  },
];

const BankingCareer = () => {
  return (
    <section id="career" className="relative py-24 bg-slate-950 overflow-hidden">

      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-indigo-900/10 to-transparent rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Professional <span className="text-gradient">Heritage</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide max-w-3xl mx-auto">
            Eight years of excellence in the <span className="text-indigo-400">financial sector</span>. Cultivating the discipline, precision, and strategic thinking that now defines my code.
          </p>
        </motion.div>

        <div>
          {careerData.map((job, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition duration-700"></div>

              <div className="glass p-8 md:p-12 rounded-3xl relative z-10 border border-white/5 flex flex-col md:flex-row gap-8 items-start md:items-center">

                {/* Large Icon Box */}
                <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br ${job.color} p-0.5 shadow-2xl flex-shrink-0`}>
                  <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center text-white text-4xl">
                    {job.icon}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-4">
                    <h3 className="text-3xl font-bold text-white mb-2 md:mb-0">{job.role}</h3>
                    <span className="text-indigo-400 font-bold text-lg">{job.period}</span>
                  </div>

                  <p className="text-xl text-slate-300 font-medium mb-4 flex items-center gap-2">
                    <FaBriefcase className="text-indigo-500" /> {job.company}
                  </p>

                  <p className="text-slate-400 text-lg leading-relaxed font-light">
                    {job.description}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BankingCareer;
