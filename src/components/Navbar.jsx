import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLang } from "../i18n.jsx";

export default function Navbar({ theme, setTheme }) {
  const { t, lang, switchLang } = useLang();
  const loc = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/projects", label: t.nav.projects },
    { to: "/blog", label: t.nav.blog },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 bg-opacity-60 backdrop-blur-md py-4 bg-white dark:bg-gray-900">
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">
            E
          </div>
          <div className="font-semibold">Elmurod</div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={
                "py-2 " +
                (loc.pathname === l.to
                  ? "text-primary-500 font-semibold"
                  : "text-gray-700 dark:text-gray-200")
              }
            >
              {l.label}
            </Link>
          ))}
          <select
            value={lang}
            onChange={(e) => switchLang(e.target.value)}
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="en">English</option>
            <option value="ru">Russian</option>
            <option value="uz">Uzbek</option>
          </select>

          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="px-3 py-1 rounded border"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </nav>

        <div className="md:hidden flex items-center gap-3">
          <select
            value={lang}
            onChange={(e) => switchLang(e.target.value)}
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="en">English</option>
            <option value="ru">Russian</option>
            <option value="uz">Uzbek</option>
          </select>
          <button
            onClick={() => setOpen((s) => !s)}
            className="p-2 rounded border"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900">
          <div className="flex flex-col gap-2 container py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2"
              >
                {l.label}
              </Link>
            ))}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="py-2 text-left"
            >
              Toggle theme
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
