import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import profilePic from "../assets/profile.jpg";
import { profileInfo } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-1rem)] flex items-center justify-center px-4 sm:px-6 pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center">
        <Reveal delay={40}>
          <div className="relative mb-6 sm:mb-7">
            <div
              className="absolute -inset-1 rounded-full bg-gradient-to-b from-sky-400/25 via-zinc-700/20 to-transparent blur-md opacity-75"
              aria-hidden="true"
            />
            <img
              src={profilePic}
              alt={profileInfo.name}
              className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full object-cover border border-zinc-700/80 shadow-2xl"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-50 leading-[1.12]">
            Hi, I’m {profileInfo.name}
          </h1>
        </Reveal>

        <Reveal delay={180}>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
            {profileInfo.tagline}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href={profileInfo.resumePath}
              download={profileInfo.resumeFilename}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-zinc-700/80 bg-zinc-900/60 text-zinc-100 font-medium text-sm sm:text-base hover:border-zinc-500 hover:bg-zinc-900 transition"
            >
              <FiDownload className="w-4 h-4 text-sky-400" />
              <span>Download Resume</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-8 flex items-center justify-center gap-3">
            <a
              href={profileInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white hover:border-zinc-600 transition"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href={profileInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-sky-400 hover:border-zinc-600 transition"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profileInfo.email}`}
              aria-label="Send email"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white hover:border-zinc-600 transition"
            >
              <FaEnvelope className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
