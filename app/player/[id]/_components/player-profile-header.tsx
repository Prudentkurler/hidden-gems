"use client"

import { useState } from "react"
import { Heart, MessageCircle, Share2, MapPin, Calendar, CheckCircle, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Player } from "@/types"
import { formatDate } from "@/lib/utils"

interface PlayerProfileHeaderProps {
  player: Player
  onContact?: () => void
}

export function PlayerProfileHeader({ player, onContact }: PlayerProfileHeaderProps) {
  const [isShortlisted, setIsShortlisted] = useState(false)

  const handleShortlist = () => {
    setIsShortlisted(!isShortlisted)
    // TODO: Implement shortlist API call
  }

  const handleContact = () => {
    if (onContact) {
      onContact()
    }
  }

  const handleShare = () => {
    // TODO: Implement share functionality
    navigator.share?.({
      title: `${player.name} - HiddenGems`,
      text: `Check out ${player.name}, a talented ${player.position} from ${player.region}`,
      url: window.location.href
    })
  }

  return (
    <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5">
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Player Photo & Basic Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="relative inline-block mb-6">
                  <img
                    src={player.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"}
                    alt={player.name}
                    className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
                  />
                  {player.verified && (
                    <div className="absolute -bottom-2 -right-2 bg-success text-white rounded-full p-2">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                  )}
                </div>
                
                <h1 className="font-poppins font-bold text-2xl mb-2">
                  {player.name}
                </h1>
                
                <div className="space-y-2 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center justify-center space-x-2">
                    <span className="font-medium text-foreground">{player.position}</span>
                    <span>•</span>
                    <span>{player.age} years old</span>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{player.region}</span>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Joined {formatDate(player.created_at)}</span>
                  </div>
                </div>

                {/* Contact Info */}
                {player.contact && (
                  <div className="space-y-2 mb-6 p-4 bg-secondary/30 rounded-lg">
                    {player.contact.phone && (
                      <div className="flex items-center space-x-2 text-sm">
                        <Phone className="h-4 w-4 text-primary" />
                        <span>{player.contact.phone}</span>
                      </div>
                    )}
                    {player.contact.email && (
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="h-4 w-4 text-primary" />
                        <span>{player.contact.email}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col space-y-3">
                  <Button onClick={handleContact} size="lg" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact Player
                  </Button>
                  
                  <div className="flex space-x-2">
                    <Button
                      variant={isShortlisted ? "primary" : "outline"}
                      onClick={handleShortlist}
                      className="flex-1"
                    >
                      <Heart className={`h-4 w-4 mr-2 ${isShortlisted ? "fill-current" : ""}`} />
                      {isShortlisted ? "Shortlisted" : "Shortlist"}
                    </Button>
                    
                    <Button variant="outline" onClick={handleShare}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Player Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status Badges */}
            <div className="flex flex-wrap gap-2">
              {player.verified && (
                <Badge variant="success">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Verified Profile
                </Badge>
              )}
              <Badge variant="secondary">
                {player.videos.length} Video{player.videos.length !== 1 ? 's' : ''}
              </Badge>
              <Badge variant="secondary">
                {player.endorsements.length} Endorsement{player.endorsements.length !== 1 ? 's' : ''}
              </Badge>
              <Badge variant="outline">
                Available for Trials
              </Badge>
            </div>

            {/* Bio */}
            <Card>
              <CardContent className="p-6">
                <h2 className="font-poppins font-semibold text-xl mb-4">About</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {player.bio || "No biography available."}
                </p>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardContent className="p-6">
                <h2 className="font-poppins font-semibold text-xl mb-4">Quick Stats</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-secondary/30 rounded-lg">
                    <p className="text-2xl font-bold text-primary">{player.stats.goals}</p>
                    <p className="text-sm text-muted-foreground">Goals</p>
                  </div>
                  <div className="text-center p-4 bg-secondary/30 rounded-lg">
                    <p className="text-2xl font-bold text-accent">{player.stats.assists}</p>
                    <p className="text-sm text-muted-foreground">Assists</p>
                  </div>
                  <div className="text-center p-4 bg-secondary/30 rounded-lg">
                    <p className="text-2xl font-bold text-warning">{player.stats.appearances}</p>
                    <p className="text-sm text-muted-foreground">Appearances</p>
                  </div>
                  <div className="text-center p-4 bg-secondary/30 rounded-lg">
                    <p className="text-2xl font-bold text-foreground">{player.height_cm}</p>
                    <p className="text-sm text-muted-foreground">Height (cm)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Club Info */}
            <Card>
              <CardContent className="p-6">
                <h2 className="font-poppins font-semibold text-xl mb-4">Current Club</h2>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-primary text-xl">
                      {player.club.split(' ').map(word => word[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{player.club}</p>
                    <p className="text-muted-foreground">{player.region} Region</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
