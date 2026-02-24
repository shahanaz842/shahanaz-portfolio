import { motion } from "framer-motion";

const stats = [
  { value: "8+", label: "Years in Banking" },
  { value: "3+", label: "Career Paths Explored" },
  { value: "10+", label: "Projects Built" },
  { value: "100%", label: "Passion for UI" },
];

const Stats = () => {
  return (
    <section className="relative py-16 bg-slate-950 overflow-hidden">

      {/* Background Decor */}
      <div className="absolute inset-0 bg-indigo-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Glass Container for the whole strip */}
          <div className="glass rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group">

            {/* Shimmer Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none"></div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800/50">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="pt-8 md:pt-0 first:pt-0 px-4"
                >
                  <h3 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-2 drop-shadow-lg">
                    {stat.value}
                  </h3>
                  <p className="text-slate-400 font-medium text-sm md:text-base tracking-wide uppercase">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
