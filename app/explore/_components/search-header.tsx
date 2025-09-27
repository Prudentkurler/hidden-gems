"use client"

import { useState } from "react"
import { Search, Filter, Grid3x3, List, MapPin, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function SearchHeader() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)

  const activeFilters = [
    { label: "Midfielders", value: "midfielder" },
    { label: "Age 18-22", value: "age_18_22" },
    { label: "Greater Accra", value: "greater_accra" }
  ]

  return (
    <div className="mb-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-headline-mobile md:text-headline-tablet font-poppins font-bold text-foreground mb-2">
          Explore Players
        </h1>
        <p className="text-lg text-muted-foreground">
          Discover exceptional football talent from across Africa
        </p>
      </div>

      {/* Search and Controls */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder="Search by name, position, club, or region..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
          
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
            
            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === "grid" ? "primary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "primary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none border-l"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {activeFilters.map((filter) => (
              <Badge
                key={filter.value}
                variant="secondary"
                className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
              >
                {filter.label}
                <button className="ml-1 text-xs">×</button>
              </Badge>
            ))}
            <Button variant="ghost" size="sm" className="text-xs">
              Clear all
            </Button>
          </div>
        )}

        {/* Results Summary */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing 847 players</span>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span>6 regions covered</span>
          </div>
        </div>
      </div>
    </div>
  )
}
