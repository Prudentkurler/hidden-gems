"use client"

import { useState } from "react"
import { Play, Clock, Calendar, Download, Subtitles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { VideoPlayer } from "@/components/player/video-player"
import { Player } from "@/types"
import { formatDuration, formatDate } from "@/lib/utils"

interface PlayerVideosProps {
  player: Player
}

export function PlayerVideos({ player }: PlayerVideosProps) {
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0)
  const [lowBandwidth, setLowBandwidth] = useState(false)

  if (player.videos.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-poppins font-semibold text-lg mb-2">No videos available</h3>
          <p className="text-muted-foreground">
            This player hasn't uploaded any highlight videos yet.
          </p>
        </CardContent>
      </Card>
    )
  }

  const selectedVideo = player.videos[selectedVideoIndex]

  return (
    <div className="space-y-6">
      {/* Main Video Player */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{selectedVideo.title}</span>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLowBandwidth(!lowBandwidth)}
              >
                {lowBandwidth ? "HD" : "Low Bandwidth"}
              </Button>              {selectedVideo.captions && selectedVideo.captions.length > 0 && (
                <Badge variant="secondary" className="text-xs">
                  <Subtitles className="h-3 w-3 mr-1" />
                  CC Available
                </Badge>
              )}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-video mb-4">
            <VideoPlayer
              src={selectedVideo.url}
              poster={selectedVideo.thumbnail}
              captions={selectedVideo.captions}
              lowBandwidth={lowBandwidth}
              controls={true}
              className="w-full h-full"
            />
          </div>
          
          {/* Video Info */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{formatDuration(selectedVideo.duration)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Uploaded {formatDate(selectedVideo.created_at)}</span>
              </div>
            </div>
            
            <Button variant="ghost" size="sm">
              <Download className="h-4 w-4 mr-1" />
              Download
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Video Playlist */}
      {player.videos.length > 1 && (
        <Card>
          <CardHeader>
            <CardTitle>All Videos ({player.videos.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {player.videos.map((video, index) => (
                <button
                  key={video.id}
                  onClick={() => setSelectedVideoIndex(index)}
                  className={`relative group text-left rounded-lg overflow-hidden transition-all ${
                    index === selectedVideoIndex
                      ? "ring-2 ring-primary"
                      : "hover:ring-1 hover:ring-border"
                  }`}
                >
                  <div className="aspect-video relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Play Overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                        <Play className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    
                    {/* Duration Badge */}
                    <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                      {formatDuration(video.duration)}
                    </div>
                    
                    {/* Selected Indicator */}
                    {index === selectedVideoIndex && (
                      <div className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded">
                        Playing
                      </div>
                    )}
                  </div>
                  
                  <div className="p-3">
                    <h4 className="font-medium text-sm mb-1 line-clamp-2">
                      {video.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(video.created_at)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
