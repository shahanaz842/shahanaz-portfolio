import { motion } from "framer-motion";

const timelineData = [
  {
    year: "2014–2021",
    title: "Banking Career",
    description:
      "Worked for around 8 years at a private commercial bank in general banking and loans & advances. Developed strong professional discipline and attention to detail.",
  },
  {
    year: "2021",
    title: "Decision to Leave",
    description:
      "For personal reasons, I decided to leave my banking career. This marked the beginning of exploring new possibilities and following my curiosity.",
  },
  {
    year: "2021–2022",
    title: "Exploring Cloud Accounting & Video Editing",
    description:
      "Tried learning cloud accounting due to my finance background, and took 3–4 video editing classes. These experiences helped me explore different creative and technical avenues, but I realized my true interest lay in web development.",
  },
  {
    year: "2022–Present",
    title: "Frontend Developer Journey",
    description:
      "Started learning React, Tailwind, and modern frontend technologies. Today, I enjoy building clean, responsive, and user-friendly web applications, combining creativity with structured problem-solving from my previous career.",
  },
];

const AboutTimelineResponsive = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-16 text-center"
        >
          About Me
        </motion.h2>

        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-indigo-500"></div>

          {timelineData.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="mb-12 flex flex-col md:flex-row items-center w-full relative"
              >
                {/* Left Spacer */}
                {isLeft && <div className="md:w-1/2 md:pr-8 md:text-right"></div>}

                {/* Timeline Card */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg md:w-1/2 relative z-10 cursor-pointer transition-transform duration-300"
                >
                  {/* Dot */}
                  <div className={`absolute top-6 w-6 h-6 bg-indigo-500 rounded-full border-2 border-white dark:border-slate-950
                    ${isLeft ? "-left-3 md:-right-3" : "-left-3 md:-left-3"}`}></div>

                  <h3 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <span className="text-indigo-500 font-medium text-sm md:text-base">{item.year}</span>
                  <p className="mt-2 text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
                </motion.div>

                {/* Right Spacer */}
                {!isLeft && <div className="md:w-1/2 md:pl-8 md:text-left"></div>}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutTimelineResponsive;
