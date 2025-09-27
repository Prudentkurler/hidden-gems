"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle, Calendar, Trophy, Users, Star, Target, Zap, Globe, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const timelineStories = [
  {
    id: 1,
    date: "January 2024",
    title: "Platform Launch",
    description: "HiddenGems officially launched across West Africa",
    icon: Star,
    stats: "50+ players registered in first week",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    date: "March 2024",
    title: "First Success Story",
    description: "Kwame Mensah signed with Liberty Professionals after scout discovery",
    icon: Trophy,
    stats: "Contract value: $15,000",
    image: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    date: "June 2024",
    title: "Regional Expansion",
    description: "Extended coverage to Nigeria, Ivory Coast, and Cameroon",
    icon: Globe,
    stats: "200+ new scouts onboarded",
    image: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    date: "September 2024",
    title: "Tech Innovation",
    description: "AI-powered scouting algorithms launched for better player matching",
    icon: Zap,
    stats: "85% improvement in match accuracy",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    date: "December 2024",
    title: "Major Partnership",
    description: "Partnership with Ghana Football Association announced",
    icon: CheckCircle,
    stats: "Official talent pipeline established",
    image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=400&h=300&fit=crop"
  }
]

const stats = [
  { icon: Users, value: "2,847", label: "Players Registered" },
  { icon: Target, value: "156", label: "Active Scouts" },
  { icon: Trophy, value: "89", label: "Success Stories" },
  { icon: Globe, value: "45+", label: "Countries" }
]

export function StoryTimelineSection() {
  const [activeStory, setActiveStory] = useState(0)

  return (
    <section className="py-32 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `linear-gradient(90deg, #84cc16 1px, transparent 1px), linear-gradient(0deg, #84cc16 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} />
      </div>

      {/* Floating Timeline Elements */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-lime-400/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        />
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
            <Calendar className="h-4 w-4 mr-2" />
            OUR JOURNEY
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Success Stories &
            <br />
            <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Milestones
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            From launch to partnerships, see how we're revolutionizing football talent discovery 
            across Africa and creating opportunities for emerging players.
          </p>
        </motion.div>

        {/* Timeline Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Timeline Navigation */}
          <div className="space-y-4">
            {timelineStories.map((story, index) => {
              const IconComponent = story.icon
              return (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg border-slate-700/50 ${
                      activeStory === index 
                        ? "ring-2 ring-lime-400/50 bg-slate-800/80 border-lime-400/50" 
                        : "bg-slate-800/40 hover:bg-slate-800/60 hover:border-lime-400/30"
                    }`}
                    onClick={() => setActiveStory(index)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                          activeStory === index 
                            ? "bg-gradient-to-r from-lime-400 to-emerald-400 text-slate-900" 
                            : "bg-slate-700/50 text-slate-400"
                        }`}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center space-x-3">
                            <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                              {story.date}
                            </Badge>
                            {activeStory === index && (
                              <Badge className="text-xs bg-lime-400 text-slate-900">
                                Active
                              </Badge>
                            )}
                          </div>
                          
                          <h3 className={`font-bold ${
                            activeStory === index ? "text-lime-400" : "text-white"
                          }`}>
                            {story.title}
                          </h3>
                          
                          <p className="text-slate-300 text-sm leading-relaxed">
                            {story.description}
                          </p>
                          
                          <div className="flex items-center text-xs text-slate-400">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {story.stats}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Featured Story Display */}
          <motion.div
            key={activeStory}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50">
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img
                  src={timelineStories[activeStory].image}
                  alt={timelineStories[activeStory].title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                
                {/* Story Info Overlay */}
                <div className="absolute bottom-4 left-4 text-white">
                  <Badge className="mb-2 bg-lime-400 text-slate-900">
                    {timelineStories[activeStory].date}
                  </Badge>
                  <h3 className="text-2xl font-bold mb-2">
                    {timelineStories[activeStory].title}
                  </h3>
                  <p className="text-slate-200 leading-relaxed">
                    {timelineStories[activeStory].description}
                  </p>
                  
                  <div className="mt-3 flex items-center text-lime-400">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    <span className="text-sm font-semibold">
                      {timelineStories[activeStory].stats}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline Progress Dots */}
        <div className="flex justify-center space-x-3 mb-16">
          {timelineStories.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveStory(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeStory
                  ? "bg-lime-400 w-8"
                  : "bg-slate-600 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-700/50 hover:border-lime-400/50 transition-colors duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-lime-400 to-emerald-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-slate-900" />
              </div>
              <div className="text-3xl font-black text-white mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}