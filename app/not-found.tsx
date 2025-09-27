"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Home, Search, ArrowLeft, Zap, Star, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function NotFound() {
  const floatingElements = [
    { icon: Star, delay: 0, x: "15%", y: "25%" },
    { icon: Target, delay: 0.5, x: "85%", y: "20%" },
    { icon: Zap, delay: 1, x: "10%", y: "75%" },
    { icon: Search, delay: 1.5, x: "80%", y: "80%" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, #84cc16 2px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Floating Icons */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute text-lime-400/20"
          style={{ left: element.x, top: element.y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut"
          }}
        >
          <element.icon className="w-12 h-12" />
        </motion.div>
      ))}

      {/* Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lime-400/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl animate-pulse delay-1000" />

      <Card className="w-full max-w-2xl mx-auto text-center shadow-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 relative z-10">
        <CardContent className="p-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* 404 Animation */}
            <div className="relative mb-12">
              <motion.div
                className="text-9xl font-black text-lime-400/20 select-none"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                404
              </motion.div>
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <motion.div 
                  className="w-32 h-32 rounded-full bg-gradient-to-r from-lime-400 to-emerald-400 flex items-center justify-center"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Search className="w-16 h-16 text-slate-900" />
                </motion.div>
              </motion.div>
            </div>

            <motion.h1
              className="text-4xl md:text-5xl font-black text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
                TALENT NOT FOUND
              </span>
            </motion.h1>

            <motion.p
              className="text-xl text-slate-300 mb-12 leading-relaxed max-w-lg mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Looks like this page has been scouted by someone else! 
              Let's get you back to discovering amazing talent.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link href="/">
                <Button 
                  size="lg" 
                  className="group bg-gradient-to-r from-lime-400 to-emerald-400 hover:from-lime-500 hover:to-emerald-500 text-slate-900 px-10 py-4 text-lg font-bold shadow-2xl border-0 relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                  />
                  <Home className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform relative z-10" />
                  <span className="relative z-10">GO HOME</span>
                </Button>
              </Link>

              <Link href="/explore">
                <Button 
                  size="lg" 
                  className="group px-10 py-4 text-lg font-bold bg-transparent border-2 border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-slate-900 transition-all duration-300"
                >
                  <ArrowLeft className="h-6 w-6 mr-3 group-hover:-translate-x-1 transition-transform" />
                  EXPLORE PLAYERS
                </Button>
              </Link>
            </motion.div>

            {/* Fun Fact */}
            <motion.div
              className="mt-16 p-6 bg-slate-700/50 rounded-2xl border border-slate-600/50"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="flex items-center justify-center text-slate-400 text-sm">
                <Zap className="w-4 h-4 mr-2 text-lime-400" />
                <span>Pro Tip: Use our AI search to find players by position, skills, or location</span>
              </div>
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>
    </div>
  )
}
