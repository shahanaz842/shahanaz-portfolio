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

const AboutTimeline = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-4">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-12"
        >
          About Me
        </motion.h2>

        {/* Timeline */}
        <div className="relative border-l-2 border-indigo-500 ml-4 md:ml-8">
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="mb-12 ml-6 relative"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-5 md:-left-6 top-1.5 w-4 h-4 md:w-5 md:h-5 bg-indigo-500 rounded-full border-2 border-white dark:border-slate-950"></div>

              {/* Content */}
              <h3 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <span className="text-indigo-500 font-medium text-sm md:text-base">{item.year}</span>
              <p className="mt-2 text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTimeline;
