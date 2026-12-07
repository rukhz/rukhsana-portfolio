import { FiBriefcase, FiCalendar } from "react-icons/fi";
import { experiences } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 px-4 sm:px-6 border-t border-zinc-900"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Experience"
            title="Experience"
            subtitle="Professional software engineering experience building production mobile applications."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-8 border-l border-zinc-800 space-y-8">
          {experiences.map((exp, index) => (
            <Reveal key={exp.id} delay={80 + index * 80}>
              <article className="relative rounded-2xl border border-zinc-800/85 bg-zinc-900/45 p-5 sm:p-7 hover:border-zinc-700 transition shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
                {/* Timeline node */}
                <span
                  className="absolute -left-[31px] sm:-left-[39px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-zinc-950 border-2 border-sky-400"
                  aria-hidden="true"
                >
                  {exp.current && (
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  )}
                </span>

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-100">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-400/10 text-sky-300 border border-sky-400/25">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                          Current
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-zinc-300">
                      <FiBriefcase className="w-4 h-4 text-zinc-400 shrink-0" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950/70 font-mono text-xs text-zinc-400 shrink-0">
                    <FiCalendar className="w-3.5 h-3.5 text-sky-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-zinc-300 leading-relaxed"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-400/80 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-zinc-800/70 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-zinc-950/80 border border-zinc-800 text-xs font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
