import { motion } from "framer-motion";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Increased stagger for more dramatic entrance
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.2, 0.65, 0.3, 0.9], // Custom cubic-bezier for premium feel
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, rotate: -5 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-950">

      {/* Background Glows */}
      <div className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">

        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.div variants={textVariants} className="inline-block mb-4 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-sm">
            <span className="text-indigo-400 font-medium text-sm tracking-wide">
              👋 Available for Hire
            </span>
          </motion.div>

          <motion.h1
            variants={textVariants}
            className="text-5xl lg:text-7xl font-bold leading-tight text-white mb-6"
          >
            MERN Stack <br />
            <span className="text-gradient">Developer</span>
          </motion.h1>

          <motion.p
            variants={textVariants}
            className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            I build <span className="text-white font-medium">reliable web systems</span>. Hi, I'm Shahanaz Pervin — combining engineering discipline with exceptional communication to deliver robust software solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={textVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              <span>View My Work</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 backdrop-blur-sm transition-all"
            >
              My resume
            </motion.a>
          </motion.div>

          <motion.div variants={textVariants} className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-slate-500">
            {/* Tech Stack Icons Placeholder or small text */}
            <span className="text-sm font-medium uppercase tracking-widest text-slate-500">Tech Stack</span>
            <div className="h-px w-12 bg-slate-800"></div>
            <div className="flex gap-4 opacity-70">
              {/* Simple icons representation */}
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" className="w-6 h-6 grayscale hover:grayscale-0 transition duration-300" alt="React" />
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" className="w-6 h-6 grayscale hover:grayscale-0 transition duration-300" alt="Tailwind" />
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" className="w-6 h-6 grayscale hover:grayscale-0 transition duration-300" alt="JS" />
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-[320px] h-[350px] lg:w-[450px] lg:h-[500px]">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-full h-full border-2 border-indigo-500/20 rounded-3xl translate-x-3 translate-y-3 lg:translate-x-5 lg:translate-y-5"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full blur-2xl opacity-40 animate-pulse"></div>

            {/* Main Image Container */}
            <div className="absolute inset-0 bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/10">
              <img
                src="https://i.ibb.co.com/nq3JqJR2/shahanaz.jpg"
                alt="Shahanaz Shathi"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay Gradient for seamless bottom blend */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950 to-transparent"></div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass px-6 py-4 rounded-xl flex items-center gap-3 shadow-xl"
            >
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase">Experience</p>
                <p className="text-white font-bold text-lg">3+ Years</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
