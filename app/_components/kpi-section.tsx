"use client"

import { Users, Search, Trophy, TrendingUp, MapPin, Award } from "lucide-react"
import { KPICard } from "@/components/dashboard/kpi-card"
import mockData from "@/data/mock-data.json"

export function KPISection() {
  const { kpis } = mockData

  const kpiData = [
    {
      title: "Registered Players",
      value: kpis.registered_players,
      icon: Users,
      description: "Active player profiles",
      trend: { value: 12, isPositive: true }
    },
    {
      title: "Active Scouts",
      value: kpis.active_scouts,
      icon: Search,
      description: "Verified talent scouts",
      trend: { value: 8, isPositive: true }
    },
    {
      title: "Trials Posted",
      value: kpis.trials_posted,
      icon: Trophy,
      description: "Open opportunities",
      trend: { value: 23, isPositive: true }
    },
    {
      title: "Players Signed",
      value: kpis.players_signed,
      icon: Award,
      description: "Success stories this month",
      trend: { value: 15, isPositive: true }
    },
    {
      title: "Average Age",
      value: kpis.avg_player_age,
      suffix: " years",
      icon: TrendingUp,
      description: "Player demographic"
    },
    {
      title: "Top Position",
      value: 0,
      icon: MapPin,
      description: kpis.most_common_position,
      // Custom display for this card
    }
  ]

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-subhead-mobile md:text-subhead-tablet lg:text-subhead-desktop font-poppins font-bold text-foreground mb-4">
            Platform Impact
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time insights into our growing community of football talent across Africa
          </p>
        </div>        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kpiData.map((kpi, index) => (
            <div
              key={kpi.title}
              className="animate-fade-in"
              style={{
                animationDelay: `${index * 0.1}s`
              } as React.CSSProperties}
            >
              <KPICard
                title={kpi.title}
                value={kpi.value}
                suffix={kpi.suffix}
                icon={kpi.icon}
                description={kpi.description}
                trend={kpi.trend}
              />
            </div>
          ))}
        </div>

        {/* Additional Stats Row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <p className="text-2xl md:text-3xl font-bold text-primary">6</p>
            <p className="text-sm text-muted-foreground">Regions Covered</p>
          </div>
          <div className="space-y-2">
            <p className="text-2xl md:text-3xl font-bold text-primary">15+</p>
            <p className="text-sm text-muted-foreground">Professional Clubs</p>
          </div>
          <div className="space-y-2">
            <p className="text-2xl md:text-3xl font-bold text-primary">98%</p>
            <p className="text-sm text-muted-foreground">Profile Accuracy</p>
          </div>
          <div className="space-y-2">
            <p className="text-2xl md:text-3xl font-bold text-primary">24/7</p>
            <p className="text-sm text-muted-foreground">Platform Support</p>
          </div>
        </div>
      </div>
    </section>
  )
}
