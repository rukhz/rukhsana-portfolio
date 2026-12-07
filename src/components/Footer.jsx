import { FiArrowUp } from "react-icons/fi";
import { profileInfo } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 px-4 sm:px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500">
        <p>
          © {new Date().getFullYear()} {profileInfo.name}. Built with React &
          Tailwind CSS.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 transition"
        >
          <span>Back to top</span>
          <FiArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
