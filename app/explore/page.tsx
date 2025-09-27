import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PlayersGrid } from "./_components/players-grid"
import { FiltersPanel } from "./_components/filters-panel"
import { SearchHeader } from "./_components/search-header"

// Mock user data
const mockUser = {
  name: "John Scout",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  role: "scout",
  unreadNotifications: 3
}

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header user={mockUser} />
      
      <main className="container mx-auto px-4 py-8">
        <SearchHeader />
        
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <FiltersPanel />
          </div>
          
          {/* Players Grid */}
          <div className="lg:col-span-3">
            <PlayersGrid />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
