import React from 'react'
import { motion } from 'framer-motion'

export default function Home(){
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="max-w-6xl mx-auto p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-600">ShareAt</h1>
        <nav>
          <a href="/login" className="text-sm text-gray-700 dark:text-gray-200">Login</a>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto p-6">
        <section className="grid md:grid-cols-2 gap-6 items-center">
          <motion.div initial={{ x: -50, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.6 }}>
            <h2 className="text-4xl font-extrabold text-secondary">Donate with confidence</h2>
            <p className="mt-4 text-gray-700 dark:text-gray-300">Schedule pickups, track donations, and support verified NGOs.</p>
          </motion.div>
          <motion.div initial={{ x:50, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.6 }}>
            <div className="h-64 bg-white dark:bg-gray-800 rounded-lg shadow-md flex items-center justify-center">Hero image</div>
          </motion.div>
        </section>
      </main>
    </div>
  )
}
