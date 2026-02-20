"use client"

import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

interface MapNode {
  id: string
  type: "origin" | "process" | "storage" | "destination"
  name: string
  location: { lat: number; lng: number; address: string }
  batchCount: number
  recentQcResult?: number
}

interface MapViewProps {
  nodes: MapNode[]
  onNodeClick: (node: MapNode) => void
  getNodeTypeColor: (type: string) => string
}

export default function MapView({ nodes, onNodeClick, getNodeTypeColor }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    if (!mapRef.current) {
      // 初始化地图
      const map = L.map(containerRef.current).setView([35.0, 110.0], 5)

      // 添加 OpenStreetMap 图层
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map)

      mapRef.current = map
    }

    const map = mapRef.current

    // 清除现有标记
    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current = []

    // 添加新标记
    nodes.forEach((node) => {
      const color = getNodeTypeColor(node.type)
      const icon = L.divIcon({
        className: "custom-marker",
        html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.4); cursor: pointer;"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      })

      const marker = L.marker([node.location.lat, node.location.lng], { icon }).addTo(map)
      
      const popupContent = `
        <div style="min-width: 200px;">
          <strong>${node.name}</strong><br/>
          <span style="font-size: 12px; color: #666;">${node.location.address}</span><br/>
          <span style="font-size: 12px;">批次数: ${node.batchCount}</span>
          ${node.recentQcResult !== undefined ? `<br/><span style="font-size: 12px;">质检通过率: ${(node.recentQcResult * 100).toFixed(1)}%</span>` : ""}
        </div>
      `
      marker.bindPopup(popupContent)
      
      marker.on("click", () => {
        onNodeClick(node)
      })

      markersRef.current.push(marker)
    })

    // 调整地图视野
    if (nodes.length > 0) {
      const group = new L.FeatureGroup(markersRef.current)
      map.fitBounds(group.getBounds().pad(0.1))
    }

    return () => {
      markersRef.current.forEach((marker) => marker.remove())
      markersRef.current = []
    }
  }, [nodes, onNodeClick, getNodeTypeColor])

  return <div ref={containerRef} className="h-full w-full" />
}
