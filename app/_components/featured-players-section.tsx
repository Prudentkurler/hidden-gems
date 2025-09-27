"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Star, TrendingUp, Crown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlayerCard } from "@/components/player/player-card"
import { Player } from "@/types"
import mockData from "@/data/mock-data.json"
import Link from "next/link"

export function FeaturedPlayersSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const players = mockData.players as Player[]
  
  // Get top 6 featured players
  const featuredPlayers = players.slice(0, 6)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredPlayers.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredPlayers.length) % featuredPlayers.length)
  }

  const handleShortlist = (playerId: string) => {
    console.log("Shortlisted player:", playerId)
  }

  const handleContact = (playerId: string) => {
    console.log("Contact player:", playerId)
  }

  return (
    <section className="py-32 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `linear-gradient(45deg, #84cc16 25%, transparent 25%), linear-gradient(-45deg, #84cc16 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #84cc16 75%), linear-gradient(-45deg, transparent 75%, #84cc16 75%)`,
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 0 30px, 30px -30px, -30px 0px'
        }} />
      </div>

      {/* Floating Stars */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-lime-400/10"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            y: [0, -50, 0],
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: Math.random() * 8 + 4,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        >
          <Star className="w-4 h-4" />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-6 bg-gradient-to-r from-lime-400 to-emerald-400 text-slate-900 px-4 py-2 text-sm font-semibold">
            <Crown className="h-4 w-4 mr-2" />
            ELITE SHOWCASE
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Rising Stars &
            <br />
            <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Top Performers
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover the most promising football talents from across Africa. 
            These featured players are making waves and catching the attention of scouts worldwide.
          </p>
        </motion.div>

        {/* Navigation Controls */}
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="border-lime-400/50 text-lime-400">
              {featuredPlayers.length} Elite Players
            </Badge>
            <Badge variant="outline" className="border-blue-400/50 text-blue-400">
              Updated Weekly
            </Badge>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={prevSlide}
              className="p-2 border-slate-700 hover:border-lime-400/50 hover:bg-lime-400/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={nextSlide}
              className="p-2 border-slate-700 hover:border-lime-400/50 hover:bg-lime-400/10"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Players Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredPlayers.map((player, index) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              {/* Elite Badge for Top 3 */}
              {index < 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="absolute -top-3 -right-3 z-20"
                >
                  <div className="bg-gradient-to-r from-amber-400 to-orange-400 p-2 rounded-full shadow-lg">
                    <Crown className="w-4 h-4 text-white" />
                  </div>
                </motion.div>
              )}
              
              <div className="hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-105">
                <PlayerCard
                  player={player}
                  onShortlist={handleShortlist}
                  onContact={handleContact}
                  showActions={true}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          <div className="text-center p-6 bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-700/50 hover:border-lime-400/50 transition-colors duration-300">
            <div className="text-3xl font-bold text-lime-400 mb-2">2,847</div>
            <div className="text-sm text-slate-300 font-medium">Total Players</div>
            <div className="flex items-center justify-center mt-2">
              <TrendingUp className="h-4 w-4 text-lime-400 mr-1" />
              <span className="text-xs text-lime-400">+12% this month</span>
            </div>
          </div>
          
          <div className="text-center p-6 bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-700/50 hover:border-blue-400/50 transition-colors duration-300">
            <div className="text-3xl font-bold text-blue-400 mb-2">156</div>
            <div className="text-sm text-slate-300 font-medium">Active Scouts</div>
            <div className="flex items-center justify-center mt-2">
              <TrendingUp className="h-4 w-4 text-blue-400 mr-1" />
              <span className="text-xs text-blue-400">+8% this week</span>
            </div>
          </div>
          
          <div className="text-center p-6 bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-700/50 hover:border-purple-400/50 transition-colors duration-300">
            <div className="text-3xl font-bold text-purple-400 mb-2">89</div>
            <div className="text-sm text-slate-300 font-medium">Success Stories</div>
            <div className="flex items-center justify-center mt-2">
              <TrendingUp className="h-4 w-4 text-purple-400 mr-1" />
              <span className="text-xs text-purple-400">+5% this month</span>
            </div>
          </div>
          
          <div className="text-center p-6 bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-700/50 hover:border-orange-400/50 transition-colors duration-300">
            <div className="text-3xl font-bold text-orange-400 mb-2">45+</div>
            <div className="text-sm text-slate-300 font-medium">Countries</div>
            <div className="flex items-center justify-center mt-2">
              <TrendingUp className="h-4 w-4 text-orange-400 mr-1" />
              <span className="text-xs text-orange-400">Growing daily</span>
            </div>
          </div>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/explore">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-lime-400 to-emerald-400 hover:from-lime-500 hover:to-emerald-500 text-slate-900 px-8 py-4 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center">
                View All Players
                <Sparkles className="h-5 w-5 ml-2" />
              </span>
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}