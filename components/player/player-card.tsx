"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, MessageCircle, MapPin, Clock, Play } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Player } from "@/types"
import { formatDuration } from "@/lib/utils"

interface PlayerCardProps {
  player: Player
  onShortlist?: (playerId: string) => void
  onContact?: (playerId: string) => void
  showActions?: boolean
}

export function PlayerCard({ 
  player, 
  onShortlist, 
  onContact, 
  showActions = true 
}: PlayerCardProps) {
  const [isShortlisted, setIsShortlisted] = useState(false)

  const handleShortlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsShortlisted(!isShortlisted)
    onShortlist?.(player.id)
  }

  const handleContact = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onContact?.(player.id)
  }

  return (
    <Link href={`/player/${player.id}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden">
        {/* Video Thumbnail */}
        <div className="relative aspect-video bg-gray-100 overflow-hidden">
          {player.videos.length > 0 ? (
            <>
              <img
                src={player.videos[0].thumbnail}
                alt={`${player.name} highlights`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <Play className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                {formatDuration(player.videos[0].duration)}
              </div>
              {player.videos.length > 1 && (
                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                  +{player.videos.length - 1} more
                </div>
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary">
              <span className="text-muted-foreground">No video available</span>
            </div>
          )}
          
          {/* Verified Badge */}
          {player.verified && (
            <div className="absolute top-2 left-2">
              <Badge variant="success" className="text-xs">
                Verified
              </Badge>
            </div>
          )}

          {/* Shortlist Button */}
          {showActions && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-2 right-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-2 h-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              onClick={handleShortlist}
            >
              <Heart
                className={`h-4 w-4 ${
                  isShortlisted ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </Button>
          )}
        </div>

        <CardContent className="p-4">
          {/* Player Info */}
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-poppins font-semibold text-lg leading-tight">
                  {player.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {player.age} years • {player.position}
                </p>
              </div>
              {player.avatar && (
                <img
                  src={player.avatar}
                  alt={player.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                />
              )}
            </div>

            {/* Location & Club */}
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{player.region}</span>
              </div>
              <span>•</span>
              <span>{player.club}</span>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex space-x-4">
                <span className="font-medium text-foreground">
                  {player.stats.goals}G
                </span>
                <span className="font-medium text-foreground">
                  {player.stats.assists}A
                </span>
                <span className="text-muted-foreground">
                  {player.stats.appearances} apps
                </span>
              </div>
              <div className="text-muted-foreground">
                {player.height_cm}cm
              </div>
            </div>

            {/* Endorsements */}
            {player.endorsements.length > 0 && (
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground line-clamp-2">
                  "{player.endorsements[0].text}" - {player.endorsements[0].by}
                </p>
              </div>
            )}

            {/* Actions */}
            {showActions && (
              <div className="flex space-x-2 pt-2">                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={handleContact}
                >
                  <MessageCircle className="h-4 w-4 mr-1" />
                  Contact
                </Button>
                <Link href={`/player/${player.id}`}>
                  <Button size="sm" className="flex-1">
                    View Profile
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
