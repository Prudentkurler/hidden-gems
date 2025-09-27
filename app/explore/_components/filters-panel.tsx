"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight, SlidersHorizontal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface FilterSection {
  id: string
  title: string
  isOpen: boolean
}

export function FiltersPanel() {
  const [sections, setSections] = useState<FilterSection[]>([
    { id: "position", title: "Position", isOpen: true },
    { id: "age", title: "Age Range", isOpen: true },
    { id: "region", title: "Region", isOpen: true },
    { id: "physical", title: "Physical", isOpen: false },
    { id: "status", title: "Status", isOpen: false },
  ])

  const [selectedPositions, setSelectedPositions] = useState<string[]>(["midfielder"])
  const [selectedRegions, setSelectedRegions] = useState<string[]>(["greater-accra"])
  const [ageRange, setAgeRange] = useState({ min: 18, max: 22 })
  const [heightRange, setHeightRange] = useState({ min: 160, max: 190 })

  const positions = [
    "Goalkeeper", "Defender", "Midfielder", "Winger", "Striker", "Forward"
  ]

  const regions = [
    "Greater Accra", "Ashanti", "Western", "Northern", "Eastern", "Central"
  ]

  const toggleSection = (sectionId: string) => {
    setSections(sections.map(section => 
      section.id === sectionId 
        ? { ...section, isOpen: !section.isOpen }
        : section
    ))
  }

  const togglePosition = (position: string) => {
    const positionKey = position.toLowerCase()
    setSelectedPositions(prev => 
      prev.includes(positionKey)
        ? prev.filter(p => p !== positionKey)
        : [...prev, positionKey]
    )
  }

  const toggleRegion = (region: string) => {
    const regionKey = region.toLowerCase().replace(" ", "-")
    setSelectedRegions(prev => 
      prev.includes(regionKey)
        ? prev.filter(r => r !== regionKey)
        : [...prev, regionKey]
    )
  }

  return (
    <Card className="sticky top-24">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center space-x-2">
          <SlidersHorizontal className="h-5 w-5" />
          <span>Filters</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Position Filter */}
        <div>
          <button
            onClick={() => toggleSection("position")}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="font-medium">Position</span>
            {sections.find(s => s.id === "position")?.isOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          
          {sections.find(s => s.id === "position")?.isOpen && (
            <div className="mt-3 space-y-2">
              {positions.map((position) => {
                const positionKey = position.toLowerCase()
                const isSelected = selectedPositions.includes(positionKey)
                
                return (
                  <button
                    key={position}
                    onClick={() => togglePosition(position)}
                    className={cn(
                      "w-full text-left p-2 rounded-lg text-sm transition-colors",
                      isSelected 
                        ? "bg-primary text-primary-foreground" 
                        : "hover:bg-secondary"
                    )}
                  >
                    {position}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Age Range Filter */}
        <div>
          <button
            onClick={() => toggleSection("age")}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="font-medium">Age Range</span>
            {sections.find(s => s.id === "age")?.isOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          
          {sections.find(s => s.id === "age")?.isOpen && (
            <div className="mt-3 space-y-3">
              <div className="flex space-x-2">
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground">Min Age</label>
                  <Input
                    type="number"
                    value={ageRange.min}
                    onChange={(e) => setAgeRange({ ...ageRange, min: parseInt(e.target.value) })}
                    className="h-8"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground">Max Age</label>
                  <Input
                    type="number"
                    value={ageRange.max}
                    onChange={(e) => setAgeRange({ ...ageRange, max: parseInt(e.target.value) })}
                    className="h-8"
                  />
                </div>
              </div>
              <div className="flex justify-center">
                <Badge variant="outline" className="text-xs">
                  {ageRange.min} - {ageRange.max} years
                </Badge>
              </div>
            </div>
          )}
        </div>

        {/* Region Filter */}
        <div>
          <button
            onClick={() => toggleSection("region")}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="font-medium">Region</span>
            {sections.find(s => s.id === "region")?.isOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          
          {sections.find(s => s.id === "region")?.isOpen && (
            <div className="mt-3 space-y-2">
              {regions.map((region) => {
                const regionKey = region.toLowerCase().replace(" ", "-")
                const isSelected = selectedRegions.includes(regionKey)
                
                return (
                  <button
                    key={region}
                    onClick={() => toggleRegion(region)}
                    className={cn(
                      "w-full text-left p-2 rounded-lg text-sm transition-colors",
                      isSelected 
                        ? "bg-primary text-primary-foreground" 
                        : "hover:bg-secondary"
                    )}
                  >
                    {region}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Physical Attributes */}
        <div>
          <button
            onClick={() => toggleSection("physical")}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="font-medium">Physical</span>
            {sections.find(s => s.id === "physical")?.isOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          
          {sections.find(s => s.id === "physical")?.isOpen && (
            <div className="mt-3 space-y-3">
              <div className="flex space-x-2">
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground">Min Height (cm)</label>
                  <Input
                    type="number"
                    value={heightRange.min}
                    onChange={(e) => setHeightRange({ ...heightRange, min: parseInt(e.target.value) })}
                    className="h-8"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground">Max Height (cm)</label>
                  <Input
                    type="number"
                    value={heightRange.max}
                    onChange={(e) => setHeightRange({ ...heightRange, max: parseInt(e.target.value) })}
                    className="h-8"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Status Filter */}
        <div>
          <button
            onClick={() => toggleSection("status")}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="font-medium">Status</span>
            {sections.find(s => s.id === "status")?.isOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          
          {sections.find(s => s.id === "status")?.isOpen && (
            <div className="mt-3 space-y-2">
              <button className="w-full text-left p-2 rounded-lg text-sm hover:bg-secondary">
                Verified Only
              </button>
              <button className="w-full text-left p-2 rounded-lg text-sm hover:bg-secondary">
                With Video
              </button>
              <button className="w-full text-left p-2 rounded-lg text-sm hover:bg-secondary">
                Available for Trials
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t space-y-2">
          <Button size="sm" className="w-full">
            Apply Filters
          </Button>
          <Button variant="outline" size="sm" className="w-full">
            Clear All
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
