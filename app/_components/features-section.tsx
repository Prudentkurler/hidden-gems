"use client"

import React from "react"
import { motion } from "framer-motion"
import { Search, Users, Shield, Zap, Globe, Target, Smartphone, BarChart3, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function FeaturesSection() {
  const features = [
    {
      icon: Search,
      title: "AI-Powered Search",
      description: "Advanced algorithms to find players by position, skills, and potential with precision",
      gradient: "from-lime-400 to-emerald-400",
      bgGlow: "bg-lime-400/10"
    },
    {
      icon: Shield,
      title: "Verified Profiles",
      description: "Blockchain-verified player profiles ensuring authenticity and trust",
      gradient: "from-blue-400 to-cyan-400",
      bgGlow: "bg-blue-400/10"
    },
    {
      icon: Zap,
      title: "Real-time Connect",
      description: "Instant messaging and video calls between players, scouts, and clubs",
      gradient: "from-purple-400 to-pink-400",
      bgGlow: "bg-purple-400/10"
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description: "Deep insights with performance tracking and predictive analytics",
      gradient: "from-orange-400 to-yellow-400",
      bgGlow: "bg-orange-400/10"
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Connect with 156+ verified scouts across 45+ countries worldwide",
      gradient: "from-emerald-400 to-teal-400",
      bgGlow: "bg-emerald-400/10"
    },
    {
      icon: Smartphone,
      title: "Mobile First",
      description: "Native mobile experience for scouting and managing profiles anywhere",
      gradient: "from-rose-400 to-pink-400",
      bgGlow: "bg-rose-400/10"
    }
  ]

  return (
    <section className="py-32 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 50px 50px, #84cc16 1px, transparent 0)`,
          backgroundSize: '100px 100px'
        }} />
      </div>

      {/* Floating Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-lime-400/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <Badge className="bg-gradient-to-r from-lime-400 to-emerald-400 text-slate-900 px-6 py-3 text-sm font-bold border-0">
              <Sparkles className="w-4 h-4 mr-2" />
              PLATFORM FEATURES
            </Badge>
          </motion.div>
          
          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            NEXT-GEN
            <br />
            <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
              SCOUTING TOOLS
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed font-medium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Cutting-edge technology meets football expertise. Our platform provides advanced tools 
            that revolutionize how talent is discovered, evaluated, and connected globally.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-lime-400/30 transition-all duration-500 hover:-translate-y-3 overflow-hidden">
                <div className={`absolute inset-0 ${feature.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <CardContent className="p-8 relative z-10">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl`}>
                    <feature.icon className="h-10 w-10 text-slate-900" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-lime-400 transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors">
                    {feature.description}
                  </p>

                  {/* Hover Effect Line */}
                  <motion.div 
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Stats */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative bg-gradient-to-r from-slate-800/80 to-slate-700/80 backdrop-blur-sm rounded-3xl p-12 border border-slate-600/50 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-lime-400/5 to-blue-400/5" />
            
            <div className="relative z-10">
              <h3 className="text-4xl font-black text-white mb-8 text-center">
                TRUSTED BY THE <span className="text-lime-400">GLOBAL</span> FOOTBALL COMMUNITY
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { number: "2,847", label: "Active Players", color: "lime" },
                  { number: "156", label: "Partner Scouts", color: "blue" },
                  { number: "89", label: "Success Stories", color: "emerald" },
                  { number: "45+", label: "Countries", color: "purple" }
                ].map((stat, index) => (
                  <motion.div 
                    key={stat.label}
                    className="text-center group cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    animate={{ 
                      y: [0, -10, 0]
                    }}
                    transition={{ 
                      y: { duration: 2, repeat: Infinity, delay: index * 0.2 }
                    }}
                  >
                    <div className={`text-5xl font-black text-${stat.color}-400 mb-2 group-hover:animate-pulse`}>
                      {stat.number}
                    </div>
                    <div className="text-slate-300 font-bold uppercase text-sm tracking-wider">
                      {stat.label}
                    </div>
                    <motion.div 
                      className={`h-1 bg-gradient-to-r from-${stat.color}-400 to-transparent mt-2 opacity-0 group-hover:opacity-100 transition-opacity`}
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
