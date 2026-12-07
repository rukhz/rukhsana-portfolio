import { skills } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 px-4 sm:px-6 border-t border-zinc-900"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Skills"
            title="Skills & Technologies"
            subtitle="Core languages, frameworks, and design tools I work with."
          />
        </Reveal>

        <div className="grid gap-3.5 sm:gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Reveal key={skill.name} delay={40 + index * 35}>
                <div className="group flex flex-col items-center justify-center rounded-xl border border-zinc-800/85 bg-zinc-900/40 p-5 sm:p-6 hover:border-zinc-700 hover:bg-zinc-900/75 hover:-translate-y-0.5 transition-all duration-200 text-center">
                  <Icon
                    size={28}
                    className={`text-zinc-300 transition-colors duration-200 ${skill.accentClass}`}
                  />
                  <p className="mt-3 text-xs sm:text-sm font-medium text-zinc-200">
                    {skill.name}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
