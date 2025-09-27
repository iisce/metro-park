import { QRCodeSVG } from "qrcode.react"
import { Card, CardContent } from "@/components/ui/card"

interface QRCodeDisplayProps {
  value: string
  size?: number
  title?: string
  description?: string
  className?: string
}

export function QRCodeDisplay({ value, size = 200, title, description, className }: QRCodeDisplayProps) {
  return (
    <Card className={className}>
      <CardContent className="flex flex-col items-center justify-center p-6">
        {title && <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>}
        {description && <p className="mb-4 text-center text-sm text-muted-foreground">{description}</p>}
        <div className="rounded-lg bg-white p-4">
          <QRCodeSVG value={value} size={size} level="M" includeMargin={false} fgColor="#000000" bgColor="#ffffff" />
        </div>
        <p className="mt-2 text-xs text-muted-foreground font-mono break-all">{value}</p>
      </CardContent>
    </Card>
  )
}
