import { motion } from "framer-motion";

const milestones = [
  {
    year: "2014–2021",
    title: "Banking Career",
    description:
      "Worked in a private commercial bank, handling general banking and loans & advances. Developed attention to detail and process-oriented thinking.",
  },
  {
    year: "2021",
    title: "UI Discovery",
    description:
      "Became fascinated by UI design while working in banking software. Realized I could pivot into frontend development.",
  },
  {
    year: "2021–Present",
    title: "Frontend Development Journey",
    description:
      "Started learning React, Tailwind, and modern frontend technologies. Built responsive and user-friendly web applications, combining creativity with analytical skills.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* Left Column - Timeline + Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8">
            About Me
          </h2>

          {/* Timeline */}
          <div className="relative ml-6 border-l-2 border-indigo-500 dark:border-indigo-400">
            {milestones.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="mb-10 ml-6 relative"
              >
                {/* Dot */}
                <span className="absolute w-4 h-4 bg-indigo-500 dark:bg-indigo-400 rounded-full -left-2.5 top-2"></span>

                {/* Text */}
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  {m.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{m.year}</p>
                <p className="text-slate-700 dark:text-slate-400 mt-2">{m.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column - Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://i.ibb.co.com/nq3JqJR2/shahanaz.jpg"
              alt="Shahanaz Shathi"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
