import React from "react";
import { useLang } from "../i18n.jsx";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const { t } = useLang();
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-2 gap-8 items-center"
    >
      <div>
        <h1 className="text-4xl font-bold">{t.hero.title}</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          {t.hero.subtitle}
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            to="/projects"
            className="px-4 py-2 rounded-md bg-primary-500 text-white"
          >
            {t.hero.ctaProjects}
          </Link>
          <Link to="/contact" className="px-4 py-2 rounded-md border">
            {t.hero.ctaContact}
          </Link>
        </div>
        <div className="mt-6 flex gap-4">
          <div className="flex gap-4">
            <a
              href="#"
              className="relative px-5 py-2 font-medium text-white bg-gray-800 rounded-lg overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 transform scale-x-0 origin-left group-hover:scale-x-100"></span>
              <span className="relative z-10 group-hover:text-white">
                GitHub
              </span>
            </a>

            <a
              href="#"
              className="relative px-5 py-2 font-medium text-white bg-gray-800 rounded-lg overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-300 transform scale-x-0 origin-left group-hover:scale-x-100"></span>
              <span className="relative z-10 group-hover:text-white">
                LinkedIn
              </span>
            </a>

            <a
              href="#"
              className="relative px-5 py-2 font-medium text-white bg-gray-800 rounded-lg overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 transform scale-x-0 origin-left group-hover:scale-x-100"></span>
              <span className="relative z-10 group-hover:text-white">
                Telegram
              </span>
            </a>
          </div>
        </div>
      </div>
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex justify-center"
      >
        <div className="w-72 h-72 rounded-2xl overflow-hidden card shadow-2xl flex items-center justify-center">
          <img
            src="https://via.placeholder.com/360"
            alt="avatar"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
