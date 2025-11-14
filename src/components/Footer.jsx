import React from "react";
import { useLang } from "../i18n.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-12 py-6 border-t bg-transparent">
      <div className="container flex items-center justify-between">
        <div className="text-sm">
          {t.footer.copyright} © {new Date().getFullYear()}
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Elmurod17"
            aria-label="GitHub"
            className="relative transition-all duration-300 hover:text-sky-400 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-sky-400 after:transition-all after:duration-300 hover:after:w-full"
          >
            GitHub
          </a>

          <a
            href="#"
            aria-label="LinkedIn"
            className="relative transition-all duration-300 hover:text-sky-400 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-sky-400 after:transition-all after:duration-300 hover:after:w-full"
          >
            LinkedIn
          </a>

          <a
            href="#"
            aria-label="Telegram"
            className="relative transition-all duration-300 hover:text-sky-400 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-sky-400 after:transition-all after:duration-300 hover:after:w-full"
          >
            Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}
