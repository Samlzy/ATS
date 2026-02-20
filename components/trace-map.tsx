"use client"

import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

interface Location {
  lat: number
  lng: number
  name: string
  stage?: string
  title?: string
}

interface TraceMapProps {
  locations: Location[]
}

const getColorForStage = (stage: string) => {
  const colors: Record<string, string> = {
    origin: "#3b82f6",
    input: "#10b981",
    harvest: "#eab308",
    process: "#a855f7",
    qc: "#ef4444",
    storage: "#f97316",
    transport: "#6366f1",
    sale: "#ec4899",
  }
  return colors[stage] || "#6b7280"
}

export default function TraceMap({ locations }: TraceMapProps) {
  const mapRef = useRef<L.Map | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    // 初始化地图
    const map = L.map(containerRef.current).setView([35.0, 110.0], 5)

    // 添加 OpenStreetMap 图层
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map)

    mapRef.current = map

    // 添加标记
    locations.forEach((loc) => {
      const icon = L.divIcon({
        className: "custom-marker",
        html: `<div style="background-color: ${getColorForStage(loc.stage || "")}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      })

      const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(map)
      marker.bindPopup(`<strong>${loc.title || loc.name}</strong><br/>${loc.name}`)
    })

    // 如果有多个位置，添加连线
    if (locations.length > 1) {
      const latlngs = locations.map((loc) => [loc.lat, loc.lng] as [number, number])
      const polyline = L.polyline(latlngs, { color: "#3b82f6", weight: 2, opacity: 0.7 }).addTo(map)
      map.fitBounds(polyline.getBounds().pad(0.1))
    } else if (locations.length === 1) {
      map.setView([locations[0].lat, locations[0].lng], 10)
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [locations])

  return <div ref={containerRef} className="h-full w-full" />
}
