"use client"

import React from "react"
import { motion } from "framer-motion"
import { Zap, Star, Target, Trophy } from "lucide-react"

export default function Loading() {
  const floatingElements = [
    { icon: Star, delay: 0, x: "20%", y: "30%" },
    { icon: Target, delay: 0.5, x: "80%", y: "25%" },
    { icon: Zap, delay: 1, x: "15%", y: "70%" },
    { icon: Trophy, delay: 1.5, x: "75%", y: "65%" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 30px 30px, #84cc16 2px, transparent 0)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Floating Icons */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute text-lime-400/20"
          style={{ left: element.x, top: element.y }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut"
          }}
        >
          <element.icon className="w-8 h-8" />
        </motion.div>
      ))}

      {/* Glowing Orbs */}
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-lime-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="text-center relative z-10">
        {/* Enhanced Football Field Animation */}
        <motion.div
          className="relative w-40 h-40 mx-auto mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Football Field with Gradient */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-lime-400 to-emerald-500 shadow-2xl">
            {/* Animated Field lines */}
            <motion.div 
              className="absolute inset-3 border-2 border-white/40 rounded-full"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute left-1/2 top-1/2 w-px h-full bg-white/40 transform -translate-x-1/2 -translate-y-1/2"
              animate={{ scaleY: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute left-1/2 top-1/2 w-6 h-6 border-2 border-white/40 rounded-full transform -translate-x-1/2 -translate-y-1/2"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />
          </div>
          
          {/* Animated Football with Trail Effect */}
          <motion.div
            className="absolute w-8 h-8 bg-white rounded-full shadow-lg"
            animate={{
              x: [20, 112, 20],
              y: [20, 112, 20],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {/* Enhanced Football pattern */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <div className="absolute w-3 h-3 bg-slate-900/30 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute w-1 h-4 bg-slate-900/20 left-1/2 transform -translate-x-1/2 rotate-45" />
              <div className="absolute w-1 h-4 bg-slate-900/20 left-1/2 transform -translate-x-1/2 -rotate-45" />
              <div className="absolute w-4 h-1 bg-slate-900/20 top-1/2 transform -translate-y-1/2 rotate-45" />
              <div className="absolute w-4 h-1 bg-slate-900/20 top-1/2 transform -translate-y-1/2 -rotate-45" />
            </div>
            
            {/* Trail effect */}
            <motion.div
              className="absolute inset-0 rounded-full bg-white/30"
              animate={{
                scale: [1, 2, 1],
                opacity: [0.5, 0, 0.5]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          </motion.div>

          {/* Orbiting particles */}
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-lime-400 rounded-full"
              style={{
                left: "50%",
                top: "50%"
              }}
              animate={{
                rotate: [0, 360],
                x: [0, Math.cos(i * 60 * Math.PI / 180) * 80],
                y: [0, Math.sin(i * 60 * Math.PI / 180) * 80]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.2
              }}
            />
          ))}
        </motion.div>

        {/* Enhanced Loading Text Animation */}
        <motion.div className="space-y-6">
          <motion.h2
            className="text-4xl font-black text-white mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
              HIDDENGEMS
            </span>
          </motion.h2>
          
          <motion.p
            className="text-lg text-slate-300 mb-8 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Discovering elite talent...
          </motion.p>

          {/* Enhanced Loading Dots */}
          <div className="flex justify-center space-x-2">
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="w-3 h-3 bg-gradient-to-r from-lime-400 to-emerald-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>

          {/* Progress Indicator */}
          <motion.div
            className="w-64 h-1 bg-slate-700 rounded-full mx-auto mt-8 overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-lime-400 to-emerald-400 rounded-full"
              animate={{
                x: ['-100%', '100%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>        </motion.div>
      </div>
    </div>
  )
}
