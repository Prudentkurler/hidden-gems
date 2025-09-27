'use client';

import { notFound } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PlayerProfileHeader } from "./_components/player-profile-header"
import { PlayerVideos } from "./_components/player-videos"
import { PlayerStats } from "./_components/player-stats"
import { PlayerEndorsements } from "./_components/player-endorsements"
import { ContactModal } from "./_components/contact-modal"
import { Player } from "@/types"
import mockData from "@/data/mock-data.json"
import { useState } from "react"

interface Props {
  params: {
    id: string
  }
}

// Mock user data
const mockUser = {
  name: "John Scout",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  role: "scout",
  unreadNotifications: 3
}

export default function PlayerProfilePage({ params }: Props) {
  // Find player in mock data
  const player = mockData.players.find(p => p.id === params.id) as Player | undefined
  
  if (!player) {
    notFound()
  }

  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header user={mockUser} />
      
      <main>
        <PlayerProfileHeader player={player} onContact={() => setIsContactModalOpen(true)} />
        
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <PlayerVideos player={player} />
              <PlayerEndorsements endorsements={player.endorsements} />
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <PlayerStats stats={player.stats} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ContactModal 
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        playerName={player.name}
        playerId={player.id}
      />
    </div>
  )
}
