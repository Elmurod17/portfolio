import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, BookOpen } from "lucide-react";

export default function Blog() {
  const posts = [
    {
      title: "Why I Code Every Day",
      desc: "Discipline beats motivation — here’s how daily coding shaped my mindset.",
    },
    {
      title: "Favorite Programming Quotes",
      desc: "‘Talk is cheap. Show me the code.’ — Linus Torvalds",
    },
    {
      title: "Building for the Web in 2025",
      desc: "My thoughts on what modern web development really means today.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto text-center mt-10"
    >
      <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
        Reflections & Notes
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Thoughts, essays, and ideas from my developer journey — all written with
        curiosity and creativity.
      </p>

      {/* Telegram links */}
      <div className="flex justify-center gap-4 mb-10">
        <motion.a
          href="https://t.me/yourblogchannel"
          target="_blank"
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 bg-blue-500 text-white px-5 py-2 rounded-xl shadow-md hover:bg-blue-600 transition"
        >
          <BookOpen className="w-4 h-4" />
          Telegram Blog
        </motion.a>

        <motion.a
          href="https://t.me/yourusefulcontent"
          target="_blank"
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 bg-purple-500 text-white px-5 py-2 rounded-xl shadow-md hover:bg-purple-600 transition"
        >
          <MessageCircle className="w-4 h-4" />
          Useful Channel
        </motion.a>
      </div>

      {/* Blog posts */}
      <div className="grid gap-5">
        {posts.map((post, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-gray-100 dark:bg-gray-800 p-5 rounded-2xl shadow-sm hover:shadow-lg cursor-pointer text-left"
          >
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
              {post.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{post.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Quote section */}
      <motion.div
        className="mt-10 italic text-gray-700 dark:text-gray-300 text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        “Code is like humor. When you have to explain it, it’s bad.”
      </motion.div>
    </motion.div>
  );
}
