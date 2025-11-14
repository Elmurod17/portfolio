import React, { useState } from 'react'
import { useLang } from '../i18n.jsx'
import { motion } from 'framer-motion'

export default function Contact(){
  const { t } = useLang()
  const [form,setForm] = useState({name:'',email:'',message:''})
  const [sent,setSent] = useState(false)
  const submit = (e)=>{
    e.preventDefault()
    setSent(true)
    setForm({name:'',email:'',message:''})
  }
  return (
    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="max-w-2xl">
      <h2 className="text-3xl font-semibold">{t.contact.title}</h2>
      {sent && <div className="mt-4 p-3 rounded bg-green-100 dark:bg-green-900">Thank you — message simulated as sent.</div>}
      <form onSubmit={submit} className="mt-4 space-y-3">
        <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder={t.contact.name} className="w-full px-3 py-2 border rounded" />
        <input required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder={t.contact.email} className="w-full px-3 py-2 border rounded" />
        <textarea required value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder={t.contact.message} className="w-full px-3 py-2 border rounded h-40" />
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-md bg-primary-500 text-white" type="submit">{t.contact.send}</button>
          <a className="px-4 py-2 rounded-md border" href="mailto:you@example.com">Email</a>
        </div>
      </form>
    </motion.div>
  )
}
