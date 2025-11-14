import React from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

export default function Layout({ children, theme, setTheme }){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar theme={theme} setTheme={setTheme} />
      <div className="container flex-1 py-10">
        {children}
      </div>
      <Footer />
    </div>
  )
}
