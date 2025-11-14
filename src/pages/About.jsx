import React from 'react'
import { useLang } from '../i18n.jsx'
import skills from '../data/skills.js'
import { motion } from 'framer-motion'

export default function About(){
  const { t } = useLang()
  return (
    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="space-y-6">
      <h2 className="text-3xl font-semibold">{t.about.title}</h2>
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">{t.about.lead}</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6 rounded-lg shadow">
          <h3 className="font-semibold mb-3">Expertise</h3>
          <div className="space-y-4">
            {skills.map(s=> (
              <div key={s.name}>
                <div className="flex justify-between text-sm">
                  <span>{s.name}</span>
                  <span>{s.level}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded mt-1 overflow-hidden">
                  <div style={{width: s.level + '%'}} className="h-2 bg-gradient-to-r from-primary-500 to-accent-500"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6 rounded-lg shadow">
          <h3 className="font-semibold mb-3">{t.about.favoritesTitle}</h3>
          <ul className="list-disc pl-5">
            {t.about.favorites.map(f=> <li key={f}>{f}</li>)}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}
