import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-slate-950 border-t border-white/5 pt-20 pb-10 overflow-hidden">

      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-900/10 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="flex flex-col md:flex-row justify-between items-center gap-10">

          {/* Brand & Tagline */}
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-white mb-2">
              Shahanaz <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Pervin</span>
            </h3>
            <p className="text-slate-400 font-light tracking-wide">
              Crafting digital experiences that matter.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
            {[
              { icon: <FaGithub />, href: "https://github.com/shahanaz842" },
              { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/shahanaz-pervin-46957362/" },
              { icon: <FaEnvelope />, href: "mailto:shahanazsathi@gmail.com" },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-slate-900/50 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:border-transparent transition-all duration-300 shadow-lg hover:shadow-indigo-500/25"
              >
                <span className="text-xl">{social.icon}</span>
              </a>
            ))}
          </div>

        </div>

        {/* Separator */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-12"></div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-light">
          <p>© {new Date().getFullYear()} Shahanaz Pervin. All rights reserved.</p>
          <p>
            Built with <span className="text-indigo-400 font-medium">React</span> & <span className="text-purple-400 font-medium">Tailwind</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
