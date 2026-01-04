import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaFigma,
  FaGitAlt,
} from "react-icons/fa";
import { SiFlutter, SiFirebase, SiPython } from "react-icons/si";
import { FaEnvelope, FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import profilePic from "./assets/profile.jpg";

const careoScreens = Object.values(
  import.meta.glob("./assets/careo/*.png", {
    eager: true,
    import: "default",
  })
);

const smmgScreens = Object.values(
  import.meta.glob("./assets/smmg/*.png", {
    eager: true,
    import: "default",
  })
);


function App() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center text-center px-6 max-w-2xl">
  {/* Profile Photo */}
  <img
    src={profilePic}
    alt="Rukhsana"
    className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border border-gray-700 mb-6"
  />
          <h1 className="text-4xl md:text-6xl font-bold">
            Hi, I’m Rukhsana
          </h1>

          <p className="mt-4 text-gray-400 text-lg">
            Developer & Designer crafting clean, meaningful digital experiences.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <button className="px-6 py-3 bg-white text-black rounded-md">
              View Portfolio
            </button>

            <a
  href="/resume.pdf"
  target="_blank"
  className="px-6 py-3 border border-gray-600 rounded-md hover:border-white transition"
>
  Resume
</a>

          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>

          <p className="text-gray-400 leading-relaxed">
            I am a Developer and Designer with a strong interest in creating
            clean, user-focused digital experiences. I enjoy working across
            design and development, combining visual clarity with practical
            functionality.
          </p>

          <p className="mt-4 text-gray-400 leading-relaxed">
            My work includes UI/UX design, mobile and web development, and
            experimental visual projects. I focus on simplicity, accessibility,
            and meaningful interaction in everything I build.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-20 px-6 bg-black">

        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">
            Projects
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
              <h3 className="text-xl font-semibold">
                Care-O – Elderly Care Mobile Application
              </h3>

              <p className="mt-3 text-gray-400">
                A mobile application designed to support elderly users through
                health monitoring, wellness features, social connection, and
                guardian support.
              </p>
            {/* UI SHOTS */}
              <div className="flex gap-4 overflow-x-auto pb-4 max-w-full">
  {careoScreens.map((src, index) => (
    <img
      key={index}
      src={src}
      alt={`Care-O screen ${index + 1}`}
     className="h-64 w-auto min-w-[160px] object-contain rounded-xl border border-gray-700 hover:scale-105 transition"

    />
  ))}
</div>


              <p className="mt-4 text-sm text-gray-500">
                Flutter · Firebase · Node.js · UI/UX Design
              </p>
            </div>

            <div className="border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
              <h3 className="text-xl font-semibold">
                Smart Meeting Minutes Generator
              </h3>
               <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full border border-yellow-500 text-yellow-400">
  In Progress
</span>

              <p className="mt-3 text-gray-400">
                An AI-powered system that automatically generates structured
                meeting minutes, summaries, and action items from recorded
                meetings.
              </p>
              {/* SMMG UI SHOTS */}
<div className="flex gap-4 overflow-x-auto pb-4 mt-4 max-w-full">
  {smmgScreens.map((src, index) => (
    <img
      key={index}
      src={src}
      alt={`SMMG screen ${index + 1}`}
      className="h-56 w-auto object-contain rounded-xl border border-gray-700 hover:scale-105 transition shrink-0"
    />
  ))}
</div>

              <p className="mt-4 text-sm text-gray-500">
                Flutter · NLP · Flask · Machine Learning
              </p>
            </div>
          </div>
        </div>
      </section>

     {/* SKILLS */}
<section className="py-20 px-6">
  <div className="max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold mb-10 text-center">
      Skills
    </h2>

    <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
      {/* Skill Card */}
      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
        <FaReact size={32} />
        <p className="mt-3 text-sm">React</p>
      </div>

      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
        <FaJs size={32} />
        <p className="mt-3 text-sm">JavaScript</p>
      </div>

      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
        <SiFlutter size={32} />
        <p className="mt-3 text-sm">Flutter</p>
      </div>

      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
        <FaHtml5 size={32} />
        <p className="mt-3 text-sm">HTML</p>
      </div>

      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
        <FaCss3Alt size={32} />
        <p className="mt-3 text-sm">CSS</p>
      </div>

      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
  <FaJava size={32} />
  <p className="mt-3 text-sm">Java</p>
</div>


      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
        <SiFirebase size={32} />
        <p className="mt-3 text-sm">Firebase</p>
      </div>

      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
        <FaFigma size={32} />
        <p className="mt-3 text-sm">Figma</p>
      </div>

      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
        <FaGitAlt size={32} />
        <p className="mt-3 text-sm">Git & GitHub</p>
      </div>

      <div className="flex flex-col items-center justify-center border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition">
        <SiPython size={32} />
        <p className="mt-3 text-sm">Python </p>
      </div>
    </div>
  </div>
</section>
   {/* CONTACT */}
<section className="py-20 px-6">
  <div className="max-w-3xl mx-auto text-center">
    <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>

    <p className="text-gray-400 mb-8">
      Feel free to reach out for collaboration, opportunities,
      or just a quick hello.
    </p>

  <div className="flex justify-center gap-8">
  {/* Email */}
  <a
    href="mailto:your-email@example.com"
    className="flex items-center justify-center w-14 h-14 border border-gray-600 rounded-full hover:border-white transition"
    aria-label="Email"
  >
    <FaEnvelope size={22} />
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/your-link"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center w-14 h-14 border border-gray-600 rounded-full hover:border-white transition"
    aria-label="LinkedIn"
  >
    <FaLinkedin size={22} />
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/rukhz"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center w-14 h-14 border border-gray-600 rounded-full hover:border-white transition"
    aria-label="GitHub"
  >
    <FaGithub size={22} />
  </a>
</div>

  </div>
</section>

    </div>
  );
}

export default App;
