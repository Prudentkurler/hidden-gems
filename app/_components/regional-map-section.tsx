"use client"

import { useState } from "react"
import { MapPin, Users, Search, Trophy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import mockData from "@/data/mock-data.json"

export function RegionalMapSection() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const { regionalData } = mockData

  const totalPlayers = regionalData.reduce((sum, region) => sum + region.player_count, 0)
  const maxPlayers = Math.max(...regionalData.map(r => r.player_count))

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-subhead-mobile md:text-subhead-tablet lg:text-subhead-desktop font-poppins font-bold text-foreground mb-4">
            Talent Across Africa
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover emerging football talent from every corner of the continent
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Regional Statistics Cards */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="font-poppins font-semibold text-xl mb-6">
              Regional Breakdown
            </h3>
            
            {regionalData.map((region) => (
              <Card
                key={region.region}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedRegion === region.region 
                    ? "ring-2 ring-primary bg-primary/5" 
                    : ""
                }`}
                onClick={() => setSelectedRegion(
                  selectedRegion === region.region ? null : region.region
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="font-semibold">{region.region}</span>
                    </div>
                    <Badge variant="secondary">
                      {((region.player_count / totalPlayers) * 100).toFixed(1)}%
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    {/* Progress Bar */}
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all duration-500"
                        style={{
                          width: `${(region.player_count / maxPlayers) * 100}%`,
                        }}
                      />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1">
                          <Users className="h-3 w-3 text-primary" />
                          <span className="font-semibold text-primary">
                            {region.player_count}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">Players</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1">
                          <Search className="h-3 w-3 text-accent" />
                          <span className="font-semibold text-accent">
                            {region.scout_count}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">Scouts</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1">
                          <Trophy className="h-3 w-3 text-warning" />
                          <span className="font-semibold text-warning">
                            {region.trial_count}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">Trials</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Map Visualization */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>Ghana Talent Distribution</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg overflow-hidden">
                  {/* Simplified Ghana Map Visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-8 w-full max-w-md">
                      {regionalData.map((region, index) => {
                        const intensity = region.player_count / maxPlayers
                        return (
                          <div
                            key={region.region}
                            className={`relative p-4 rounded-lg cursor-pointer transition-all hover:scale-105 ${
                              selectedRegion === region.region
                                ? "ring-2 ring-primary"
                                : ""
                            }`}
                            style={{
                              backgroundColor: `rgba(46, 139, 87, ${0.1 + intensity * 0.4})`,
                            }}
                            onClick={() => setSelectedRegion(
                              selectedRegion === region.region ? null : region.region
                            )}
                          >
                            <div className="text-center">
                              <p className="font-semibold text-sm mb-1">
                                {region.region}
                              </p>
                              <div className="flex justify-center space-x-2 text-xs">
                                <span className="bg-white/80 px-2 py-1 rounded">
                                  {region.player_count}
                                </span>
                              </div>
                            </div>

                            {/* Floating indicators */}
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-white text-xs font-bold">
                                {Math.floor(intensity * 10) || 1}
                              </span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    <p className="text-xs font-semibold mb-2">Player Density</p>
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 bg-primary/20 rounded"></div>
                        <span>Low</span>
                      </div>
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 bg-primary/60 rounded"></div>
                        <span>High</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Selected Region Details */}
                {selectedRegion && (
                  <div className="mt-6 p-4 bg-primary/5 rounded-lg border">
                    {(() => {
                      const region = regionalData.find(r => r.region === selectedRegion)
                      if (!region) return null
                      
                      return (
                        <div>
                          <h4 className="font-poppins font-semibold mb-3">
                            {region.region} Region
                          </h4>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div className="text-center p-3 bg-white rounded-lg">
                              <p className="text-2xl font-bold text-primary">
                                {region.player_count}
                              </p>
                              <p className="text-muted-foreground">
                                Registered Players
                              </p>
                            </div>
                            <div className="text-center p-3 bg-white rounded-lg">
                              <p className="text-2xl font-bold text-accent">
                                {region.scout_count}
                              </p>
                              <p className="text-muted-foreground">
                                Active Scouts
                              </p>
                            </div>
                            <div className="text-center p-3 bg-white rounded-lg">
                              <p className="text-2xl font-bold text-warning">
                                {region.trial_count}
                              </p>
                              <p className="text-muted-foreground">
                                Open Trials
                              </p>
                            </div>
                          </div>
                        </div>
                      )
                    })()}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
