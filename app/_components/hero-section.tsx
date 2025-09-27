"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowRight, Play, Zap, Star, Trophy, Target, Shield, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function HeroSection() {
  const floatingElements = [
    { icon: Star, delay: 0, x: "10%", y: "20%" },
    { icon: Trophy, delay: 0.5, x: "85%", y: "15%" },
    { icon: Target, delay: 1, x: "15%", y: "80%" },
    { icon: Zap, delay: 1.5, x: "80%", y: "75%" }
  ]

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden flex items-center">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, #10b981 2px, transparent 0)`,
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
          <element.icon className="w-8 h-8" />
        </motion.div>
      ))}

      {/* Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <Badge className="bg-gradient-to-r from-lime-400 to-emerald-400 text-slate-900 px-6 py-3 text-sm font-bold shadow-lg border-0 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                />
                <Zap className="w-4 h-4 mr-2" />
                AFRICA'S #1 FOOTBALL SCOUTING PLATFORM
              </Badge>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              className="text-6xl md:text-7xl lg:text-8xl font-black mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="text-white">SCOUT</span>
              <br />
              <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
                CONNECT
              </span>
              <br />
              <span className="text-white">SUCCEED</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Where African football talent meets global opportunities. 
              <span className="text-lime-400">Discover.</span> 
              <span className="text-blue-400"> Connect.</span> 
              <span className="text-emerald-400"> Excel.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-6 mb-16 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Link href="/explore">
                <Button 
                  size="lg" 
                  className="group relative bg-gradient-to-r from-lime-400 to-emerald-400 hover:from-lime-500 hover:to-emerald-500 text-slate-900 px-10 py-6 text-lg font-bold shadow-2xl border-0 overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                  />
                  <Play className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform relative z-10" />
                  <span className="relative z-10">EXPLORE TALENT</span>
                  <ArrowRight className="h-6 w-6 ml-3 group-hover:translate-x-1 transition-transform relative z-10" />
                </Button>
              </Link>
              
              <Link href="/auth/signup">
                <Button 
                  size="lg" 
                  className="group px-10 py-6 text-lg font-bold bg-transparent border-2 border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-slate-900 transition-all duration-300 shadow-xl"
                >
                  JOIN AS SCOUT
                  <motion.div
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </Button>
              </Link>
            </motion.div>

            {/* Animated Stats */}
            <motion.div
              className="grid grid-cols-3 gap-8 text-center lg:text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {[
                { number: "2,847+", label: "Players", color: "text-lime-400" },
                { number: "156+", label: "Scouts", color: "text-blue-400" },
                { number: "89+", label: "Success Stories", color: "text-emerald-400" }
              ].map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`text-4xl font-black ${stat.color} mb-2 group-hover:animate-pulse`}>
                    {stat.number}
                  </div>
                  <div className="text-slate-400 font-medium uppercase text-sm tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Interactive Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-96">
              {/* Central Interactive Element */}
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                whileHover={{ scale: 1.1 }}
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-32 h-32 bg-gradient-to-r from-lime-400 to-emerald-400 rounded-full flex items-center justify-center shadow-2xl">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Trophy className="w-16 h-16 text-slate-900" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Floating Info Cards */}
              <motion.div
                className="absolute top-8 right-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <Card className="w-64 shadow-xl border-0 bg-white/95 backdrop-blur">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <Shield className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">Verified Profiles</div>
                        <div className="text-xs text-gray-600">100% Authentic</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                className="absolute bottom-8 left-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                <Card className="w-60 shadow-xl border-0 bg-white/95 backdrop-blur">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Globe className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">Global Reach</div>
                        <div className="text-xs text-gray-600">45+ Countries</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}