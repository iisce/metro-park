"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { LucideIcon } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: LucideIcon
  trend?: {
    value: string
    type: "positive" | "negative" | "neutral"
  }
  className?: string
}

export function StatsCard({ title, value, subtitle, icon: Icon, trend, className = "" }: StatsCardProps) {
  const getTrendBadge = () => {
    if (!trend) return null

    switch (trend.type) {
      case "positive":
        return <Badge className="bg-green-100 text-green-800 border-green-200">{trend.value}</Badge>
      case "negative":
        return <Badge className="bg-red-100 text-red-800 border-red-200">{trend.value}</Badge>
      case "neutral":
        return <Badge variant="secondary">{trend.value}</Badge>
      default:
        return <Badge variant="secondary">{trend.value}</Badge>
    }
  }

  return (
    <Card className={className}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-muted-foreground">{title}</p>
            {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          <div className="flex flex-col items-end gap-2">
            {Icon && <Icon className="h-8 w-8 text-muted-foreground" />}
            {getTrendBadge()}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
