import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight, FiCheck, FiCopy, FiDownload } from "react-icons/fi";
import { profileInfo } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileInfo.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 px-4 sm:px-6 border-t border-zinc-900"
    >
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <SectionHeading
            eyebrow="05 / Contact"
            title="Get in Touch"
            subtitle="Feel free to reach out for collaboration, opportunities, or just a quick hello."
            align="center"
          />
        </Reveal>

        <Reveal delay={90}>
          <div className="grid gap-4 sm:grid-cols-3">
            {/* Email Card */}
            <div className="rounded-2xl border border-zinc-800/85 bg-zinc-900/45 p-5 hover:border-zinc-700 transition flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700/60 text-sky-400">
                  <FaEnvelope className="w-4 h-4" />
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-zinc-800 bg-zinc-950/70 text-xs text-zinc-400 hover:text-white hover:border-zinc-700 transition"
                >
                  {copied ? (
                    <>
                      <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Email
                </p>
                <a
                  href={`mailto:${profileInfo.email}`}
                  className="mt-1 block text-sm font-medium text-zinc-100 hover:text-sky-300 transition break-all"
                >
                  {profileInfo.email}
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={profileInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-zinc-800/85 bg-zinc-900/45 p-5 hover:border-zinc-700 transition flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700/60 text-sky-400">
                  <FaLinkedin className="w-4 h-4" />
                </span>
                <FiArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  LinkedIn
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100 group-hover:text-sky-300 transition">
                  Connect on LinkedIn
                </p>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={profileInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-zinc-800/85 bg-zinc-900/45 p-5 hover:border-zinc-700 transition flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700/60 text-zinc-100">
                  <FaGithub className="w-4 h-4" />
                </span>
                <FiArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  GitHub
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100 group-hover:text-sky-300 transition">
                  github.com/rukhz
                </p>
              </div>
            </a>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-6 flex justify-center">
            <a
              href={profileInfo.resumePath}
              download={profileInfo.resumeFilename}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 text-sm font-medium text-zinc-200 hover:text-white hover:border-zinc-600 transition"
            >
              <FiDownload className="w-4 h-4 text-sky-400" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
