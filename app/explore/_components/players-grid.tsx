"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PlayerCard } from "@/components/player/player-card"
import { Player } from "@/types"
import mockData from "@/data/mock-data.json"

export function PlayersGrid() {
  const [currentPage, setCurrentPage] = useState(1)
  const playersPerPage = 12
  const players = mockData.players as Player[]
  
  // Simulate more players by duplicating the data
  const allPlayers = Array.from({ length: 50 }, (_, index) => ({
    ...players[index % players.length],
    id: `pl_${index + 1}`,
    name: `${players[index % players.length].name} ${index > 2 ? index - 2 : ''}`.trim()
  }))

  const totalPages = Math.ceil(allPlayers.length / playersPerPage)
  const startIndex = (currentPage - 1) * playersPerPage
  const currentPlayers = allPlayers.slice(startIndex, startIndex + playersPerPage)

  const handleShortlist = (playerId: string) => {
    console.log("Shortlisted player:", playerId)
    // TODO: Implement shortlist functionality
  }

  const handleContact = (playerId: string) => {
    console.log("Contact player:", playerId)
    // TODO: Implement contact functionality
  }

  const goToPage = (page: number) => {
    setCurrentPage(page)
    // Scroll to top of results
    document.getElementById('players-grid')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div id="players-grid" className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {startIndex + 1}-{Math.min(startIndex + playersPerPage, allPlayers.length)} of {allPlayers.length} players
        </p>
        
        <select className="text-sm border rounded-lg px-3 py-1">
          <option>Sort by: Newest</option>
          <option>Sort by: Name</option>
          <option>Sort by: Age</option>
          <option>Sort by: Position</option>
        </select>
      </div>

      {/* Players Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {currentPlayers.map((player) => (
          <PlayerCard
            key={player.id}
            player={player as Player}
            onShortlist={handleShortlist}
            onContact={handleContact}
            showActions={true}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2 pt-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          {/* Page Numbers */}
          <div className="flex space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }

              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "primary" : "outline"}
                  size="sm"
                  onClick={() => goToPage(pageNum)}
                  className="w-10"
                >
                  {pageNum}
                </Button>
              )
            })}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Empty State */}
      {currentPlayers.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-secondary rounded-full flex items-center justify-center">
            <span className="text-2xl">⚽</span>
          </div>
          <h3 className="font-poppins font-semibold text-lg mb-2">
            No players found
          </h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your filters or search terms
          </p>
          <Button variant="outline">
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}
