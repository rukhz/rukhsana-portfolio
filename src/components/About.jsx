import { FiLayers, FiLayout, FiSmartphone } from "react-icons/fi";
import { aboutParagraphs } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const focusAreas = [
  {
    icon: FiLayout,
    title: "UI/UX Design",
    detail: "Designing clean, intuitive interfaces with visual clarity.",
  },
  {
    icon: FiSmartphone,
    title: "Mobile & Web Development",
    detail: "Building responsive applications across Flutter and modern web stacks.",
  },
  {
    icon: FiLayers,
    title: "Simplicity & Accessibility",
    detail: "Focusing on practical functionality and meaningful interaction.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            eyebrow="01 / About"
            title="About Me"
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <Reveal delay={80} className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 sm:p-8 space-y-5">
              {aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base text-zinc-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="lg:col-span-5 grid gap-4">
            {focusAreas.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={120 + idx * 70}>
                  <div className="flex items-start gap-4 rounded-xl border border-zinc-800/75 bg-zinc-900/35 p-4 sm:p-5 hover:border-zinc-700 transition">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-800/80 border border-zinc-700/60 text-sky-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-zinc-100">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
