import React, { createContext, useContext, useState } from 'react'

const translations = {
  en: {
    nav: { home: 'Home', about: 'About', projects: 'Projects', blog: 'Blog', contact: 'Contact' },
    hero: {
      title: "Elmurod Turduboyev",
      subtitle: "A meticulous software craftsman who forges elegant, performant web experiences.",
      ctaProjects: 'Explore Projects',
      ctaContact: 'Get in Touch'
    },
    about: {
      title: 'About Me',
      lead: "I am an ardent technologist specialising in crafting intuitive digital products and scalable web applications. I favour clarity, performance and timeless aesthetics.",
      favoritesTitle: 'Intellectual Pursuits',
      favorites: ['Outliers — Malcolm Gladwell','Designing Interfaces — Jenifer Tidwell','VSCode']
    },
    projects: {
      title: 'Selected Works',
      description: 'A curated showcase of discerning projects demonstrating design, architecture and implementation.'
    },
    projectCard: {
      viewLive: 'View Live',
      viewCode: 'View Code'
    },
    contact: {
      title: 'Contact',
      name: 'Your name',
      email: 'Email address',
      message: 'Write your message here...',
      send: 'Send Message'
    },
    footer: { copyright: 'Crafted with care.' }
  },
  ru: {
    nav: { home: 'Главная', about: 'Обо мне', projects: 'Проекты', blog: 'Блог', contact: 'Контакты' },
    hero: {
      title: 'Элмурод Турдубоев',
      subtitle: 'Я скрупулёзный разработчик, создающий элегантные и производительные веб-решения.',
      ctaProjects: 'Посмотреть проекты',
      ctaContact: 'Связаться'
    },
    about: {
      title: 'Обо мне',
      lead: 'Я увлечённый технолог, специализирующийся на создании интуитивных цифровых продуктов и масштабируемых веб-приложений. Я ценю ясность, производительность и вечную эстетику.',
      favoritesTitle: 'Интеллектуальные интересы',
      favorites: ['Outliers — Malcolm Gladwell','Designing Interfaces — Jenifer Tidwell','VSCode']
    },
    projects: {
      title: 'Избранные работы',
      description: 'Кураторская подборка проектов, демонстрирующих дизайн, архитектуру и реализацию.'
    },
    projectCard: {
      viewLive: 'Открыть',
      viewCode: 'Код'
    },
    contact: {
      title: 'Контакты',
      name: 'Ваше имя',
      email: 'Электронная почта',
      message: 'Напишите сообщение...',
      send: 'Отправить'
    },
    footer: { copyright: 'Создано с вниманием.' }
  },
  uz: {
    nav: { home: "Bosh sahifa", about: "Haqimda", projects: "Loyihalar", blog: "Blog", contact: "Bog'lanish" },
    hero: {
      title: "Elmurod Turduboyev",
      subtitle: "Men mukammal, samarali va go'zal web tajribalar yaratuvchisiman.",
      ctaProjects: "Loyihalarni ko'rish",
      ctaContact: "Bog'lanish"
    },
    about: {
      title: "Haqimda",
      lead: "Men foydalanuvchilar uchun intuitiv raqamli mahsulotlar va kengaytiriladigan veb ilovalar yaratishga ixtisoslashgan ishtiyoqli texnologman. Men hamda sodda, samarali va nafis dizaynni qadrlayman.",
      favoritesTitle: "Intellektual qiziqishlar",
      favorites: ['Outliers — Malcolm Gladwell','Designing Interfaces — Jenifer Tidwell','VSCode']
    },
    projects: {
      title: "Tanlangan ishlanmalar",
      description: "Dizayn, arxitektura va amalga oshirilishni namoyish etuvchi loyihalar to'plami."
    },
    projectCard: {
      viewLive: "Onlayn ko'rish",
      viewCode: "Kod"
    },
    contact: {
      title: "Bog'lanish",
      name: "Ismingiz",
      email: "Email manzili",
      message: "Xabaringizni yozing...",
      send: "Yuborish"
    },
    footer: { copyright: 'Ehtiyot bilan yaratilgan.' }
  }
}

const LangContext = createContext()
export function LanguageProvider({ children }){
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en')
  const switchLang = (l) => { setLang(l); localStorage.setItem('lang', l) }
  const t = translations[lang] || translations.en
  return <LangContext.Provider value={{ t, lang, switchLang }}>{children}</LangContext.Provider>
}

export const useLang = () => React.useContext(LangContext)
