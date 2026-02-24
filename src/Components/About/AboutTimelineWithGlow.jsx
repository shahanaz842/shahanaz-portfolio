import { motion } from "framer-motion";
import { FaUniversity, FaCloud, FaLaptopCode, FaSignOutAlt } from "react-icons/fa";

const timelineData = [
  {
    year: "2014–2021",
    title: "Banking Career",
    description:
      "Worked for around 8 years at a private commercial bank in general banking and loans & advances. Developed strong professional discipline and attention to detail.",
    icon: <FaUniversity className="w-5 h-5 md:w-6 md:h-6 text-white" />,
    color: "from-indigo-500 to-indigo-400",
  },
  {
    year: "2021",
    title: "Decision to Leave",
    description:
      "For personal reasons, I decided to leave my banking career. This marked the beginning of exploring new possibilities and following my curiosity.",
    icon: <FaSignOutAlt className="w-5 h-5 md:w-6 md:h-6 text-white" />,
    color: "from-purple-500 to-pink-500",
  },
  {
    year: "2021–2022",
    title: "Exploring Cloud Accounting & Video Editing",
    description:
      "Tried learning cloud accounting due to my finance background, and took 3–4 video editing classes. These experiences helped me explore different creative and technical avenues, but I realized my true interest lay in web development.",
    icon: <FaCloud className="w-5 h-5 md:w-6 md:h-6 text-white" />,
    color: "from-green-500 to-teal-400",
  },
  {
    year: "2022–Present",
    title: "Frontend Developer Journey",
    description:
      "Started learning React, Tailwind, and modern frontend technologies. Today, I enjoy building clean, responsive, and user-friendly web applications, combining creativity with structured problem-solving from my previous career.",
    icon: <FaLaptopCode className="w-5 h-5 md:w-6 md:h-6 text-white" />,
    color: "from-indigo-500 to-purple-500",
  },
];

const AboutTimelineWithGlow = () => {
  return (
    <section id="about" className="relative py-24 bg-slate-950 overflow-hidden">

      {/* Background Glows for Depth */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-gradient">Story</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto">
            A journey of transformation — crafting digital experiences with <span className="text-indigo-400">passion</span> and <span className="text-purple-400">precision</span>.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-indigo-500/30"></div>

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
                {/* Left Spacer for Left Items, Content for Right Items (Mobile handles order via flex-col) */}
                <div className={`hidden md:block md:w-1/2 ${isLeft ? "pr-12 text-right" : "pl-12 text-left order-last"}`}>
                  {/* Date Display for Desktop */}
                  <span className="text-indigo-400 font-bold text-lg tracking-wider block mb-2">{item.year}</span>
                  <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                </div>

                {/* Timeline Node/Icon */}
                <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20">
                  <div className={`w-12 h-12 rounded-full border-4 border-slate-950 bg-gradient-to-br ${item.color} shadow-[0_0_20px_rgba(99,102,241,0.4)] flex items-center justify-center text-white`}>
                    {item.icon}
                  </div>
                </div>

                {/* Card Content */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`glass p-8 rounded-2xl w-full md:w-[45%] relative z-10 hover:bg-white/5 transition-all duration-300 group
                    ${isLeft ? "md:mr-auto" : "md:ml-auto"}
                  `}
                >
                  {/* Mobile header view */}
                  <div className="md:hidden mb-4">
                    <span className="text-indigo-400 font-bold text-sm uppercase tracking-wider">{item.year}</span>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  </div>

                  <p className="text-slate-300 leading-relaxed font-light group-hover:text-slate-200 transition-colors">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutTimelineWithGlow;
