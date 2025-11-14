import React from 'react'
import { useLang } from '../i18n.jsx'
import projects from '../data/projects.js'
import { motion } from 'framer-motion'

export default function Projects(){
  const { t } = useLang()
  return (
    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="space-y-6">
      <h2 className="text-3xl font-semibold">{t.projects.title}</h2>
      <p className="text-gray-600 dark:text-gray-300">{t.projects.description}</p>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(p=>(
          <motion.div key={p.id} whileHover={{ y:-6 }} className="card rounded-lg overflow-hidden shadow">
            <img src={p.img} alt={p.title} className="w-full h-40 object-cover"/>
            <div className="p-4">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm mt-2">{p.description}</p>
              <div className="mt-4 flex gap-2">
                <a href={p.live} className="px-3 py-1 border rounded text-sm">{t.projectCard.viewLive}</a>
                <a href={p.code} className="px-3 py-1 rounded bg-gray-800 text-white text-sm">{t.projectCard.viewCode}</a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
