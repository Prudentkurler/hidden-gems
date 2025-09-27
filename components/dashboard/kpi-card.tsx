"use client"

import { useEffect, useState } from "react"
import CountUp from "react-countup"
import { Card, CardContent } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPICardProps {
  title: string
  value: number
  suffix?: string
  prefix?: string
  icon?: LucideIcon
  description?: string
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

export function KPICard({
  title,
  value,
  suffix = "",
  prefix = "",
  icon: Icon,
  description,
  trend,
  className
}: KPICardProps) {
  const [startAnimation, setStartAnimation] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setStartAnimation(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              {title}
            </p>
            <div className="flex items-baseline space-x-1">
              <span className="text-3xl font-bold font-poppins text-foreground">
                {prefix}
                {startAnimation ? (
                  <CountUp
                    start={0}
                    end={value}
                    duration={2}
                    separator=","
                    preserveValue
                  />
                ) : (
                  0
                )}
                {suffix}
              </span>
            </div>
            
            {description && (
              <p className="text-sm text-muted-foreground">
                {description}
              </p>
            )}

            {trend && (
              <div className="flex items-center space-x-1">
                <span
                  className={cn(
                    "text-xs font-medium",
                    trend.isPositive ? "text-success" : "text-destructive"
                  )}
                >
                  {trend.isPositive ? "↗" : "↘"} {Math.abs(trend.value)}%
                </span>
                <span className="text-xs text-muted-foreground">
                  vs last month
                </span>
              </div>
            )}
          </div>

          {Icon && (
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon className="h-6 w-6 text-primary" />
              </div>
            </div>
          )}
        </div>

        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
      </CardContent>
    </Card>
  )
}
