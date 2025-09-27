"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowRight, Search, Star, Zap, Crown, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function CTASection() {
  const userTypes = [
    {
      title: "Players",
      description: "Showcase your talent and get discovered by elite scouts worldwide",
      cta: "START YOUR JOURNEY",
      href: "/upload",
      icon: Rocket,
      gradient: "from-lime-400 to-emerald-400",
      features: ["AI-Powered Profile", "HD Video Highlights", "Real-time Analytics", "Direct Scout Connect"]
    },
    {
      title: "Scouts",
      description: "Access premium tools to discover the next generation of superstars",
      cta: "DISCOVER TALENT",
      href: "/explore",
      icon: Search,
      gradient: "from-blue-400 to-cyan-400",
      features: ["Advanced AI Search", "Verified Profiles Only", "Instant Messaging", "Performance Insights"]
    },
    {
      title: "Clubs",
      description: "Partner with us to access exclusive talent and recruitment tools",
      cta: "BECOME A PARTNER",
      href: "/auth/signup",
      icon: Crown,
      gradient: "from-purple-400 to-pink-400",
      features: ["Elite Partnerships", "Bulk Recruitment", "Team Management", "24/7 VIP Support"]
    }
  ]

  return (
    <section className="py-32 bg-gradient-to-b from-slate-900 to-black relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 30px 30px, #84cc16 2px, transparent 0)`,
          backgroundSize: '60px 60px'
        }} />
        
        {/* Animated Shapes */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 border border-lime-400/10 rounded-full"
            style={{
              left: `${10 + (i * 15)}%`,
              top: `${10 + (i % 3) * 30}%`
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.3, 0.1],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: Infinity,
              delay: i * 0.5
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <Badge className="mb-6 bg-gradient-to-r from-lime-400 to-emerald-400 text-slate-900 px-6 py-3 text-sm font-bold border-0">
            <Zap className="w-4 h-4 mr-2" />
            CHOOSE YOUR PATH
          </Badge>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8">
            READY TO
            <br />
            <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
              DOMINATE
            </span>
            <br />
            FOOTBALL?
          </h2>          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed font-medium">
            Join the elite platform that's revolutionizing football scouting. Whether you're a player with dreams,
            a scout seeking talent, or a club building the future.
          </p>
        </motion.div>

        {/* User Type Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {userTypes.map((userType, index) => (
            <motion.div
              key={userType.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <Card className="h-full bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 hover:border-lime-400/50 transition-all duration-500 overflow-hidden group-hover:scale-105">
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${userType.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Card Content */}
                <CardContent className="p-8 relative z-10">
                  <div className="text-center">
                    {/* Icon */}
                    <motion.div 
                      className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-r ${userType.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <userType.icon className="w-10 h-10 text-slate-900" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-3xl font-black text-white mb-4 group-hover:text-lime-400 transition-colors">
                      {userType.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-300 mb-8 leading-relaxed">
                      {userType.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3 mb-8">
                      {userType.features.map((feature, featureIndex) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.2 + featureIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-center text-sm text-slate-400"
                        >
                          <div className={`w-2 h-2 bg-gradient-to-r ${userType.gradient} rounded-full mr-3 flex-shrink-0`} />
                          {feature}
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Link href={userType.href}>
                      <Button 
                        className={`w-full group/btn bg-gradient-to-r ${userType.gradient} hover:scale-105 text-slate-900 font-bold py-4 transition-all duration-300 shadow-lg relative overflow-hidden`}
                      >
                        <motion.div
                          className="absolute inset-0 bg-white/20"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.5 }}
                        />
                        <span className="relative z-10">{userType.cta}</span>
                        <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform relative z-10" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Mega CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <Card className="bg-gradient-to-r from-slate-800 to-slate-700 border border-lime-400/20 overflow-hidden relative">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-lime-400/5 to-blue-400/5" />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
            
            <CardContent className="p-16 text-center relative z-10">
              <Badge className="mb-6 bg-gradient-to-r from-lime-400 to-emerald-400 text-slate-900 px-6 py-3 text-sm font-bold border-0">
                <Star className="w-4 h-4 mr-2" />
                LIMITED TIME OFFER
              </Badge>
              
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
                  FREE PREMIUM
                </span>
                <br />
                FOR EARLY ADOPTERS
              </h3>
              
              <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                Be among the first 1000 users and unlock premium features worth $299/year - completely free. 
                Limited spots available!
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link href="/auth/signup">
                  <Button 
                    size="lg" 
                    className="group bg-gradient-to-r from-lime-400 to-emerald-400 hover:from-lime-500 hover:to-emerald-500 text-slate-900 px-12 py-6 text-xl font-black shadow-2xl border-0 overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.5 }}
                    />
                    <Rocket className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform relative z-10" />
                    <span className="relative z-10">CLAIM YOUR SPOT NOW</span>
                    <ArrowRight className="h-6 w-6 ml-3 group-hover:translate-x-1 transition-transform relative z-10" />
                  </Button>
                </Link>
                
                <div className="text-slate-400 text-sm">
                  <div className="font-semibold">⚡ 267 spots remaining</div>
                  <div>🔥 Join 733+ early adopters</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}