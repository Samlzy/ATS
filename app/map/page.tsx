"use client"

import { useEffect, useState } from "react"
import { getMapNodesData, getBatchesData } from "@/data/static-api"
import { getProductTypeLabel } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { MapPin, Package } from "lucide-react"
import dynamic from "next/dynamic"

const MapView = dynamic(() => import("@/components/map-view"), { ssr: false })

interface MapNode {
  id: string
  type: "origin" | "process" | "storage" | "destination"
  name: string
  location: { lat: number; lng: number; address: string }
  batchCount: number
  recentQcResult?: number
}

export default function MapPage() {
  const [nodes, setNodes] = useState<MapNode[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedNode, setSelectedNode] = useState<MapNode | null>(null)
  const [productType, setProductType] = useState<string>("all")
  const [nodeType, setNodeType] = useState<string>("all")
  const [batches, setBatches] = useState<any[]>([])

  useEffect(() => {
    try {
      setNodes(getMapNodesData())
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (selectedNode) {
      setBatches(getBatchesData({}).slice(0, 10))
    }
  }, [selectedNode])

  const filteredNodes = nodes.filter((node) => {
    if (nodeType !== "all") {
      if (nodeType === "origin" && node.type !== "origin") return false
      if (nodeType === "process" && node.type !== "process") return false
      if (nodeType === "storage" && node.type !== "storage") return false
      if (nodeType === "destination" && node.type !== "destination") return false
    }
    return true
  })

  const getNodeTypeName = (type: string) => {
    const names: Record<string, string> = {
      origin: "产地",
      process: "加工厂",
      storage: "仓库",
      destination: "目的地",
    }
    return names[type] || type
  }

  const getNodeTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      origin: "#3b82f6",
      process: "#a855f7",
      storage: "#f97316",
      destination: "#ec4899",
    }
    return colors[type] || "#6b7280"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">地图视图</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* 左侧筛选面板 */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>筛选条件</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">产品类型</label>
                <Select value={productType} onValueChange={setProductType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部</SelectItem>
                    <SelectItem value="wheat">中国特麦</SelectItem>
                    <SelectItem value="egg">鸡蛋</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">环节类型</label>
                <Select value={nodeType} onValueChange={setNodeType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部</SelectItem>
                    <SelectItem value="origin">产地</SelectItem>
                    <SelectItem value="process">加工厂</SelectItem>
                    <SelectItem value="storage">仓库</SelectItem>
                    <SelectItem value="destination">目的地</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground mb-2">节点统计</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>总节点数:</span>
                    <span className="font-medium">{filteredNodes.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>产地:</span>
                    <span className="font-medium">{filteredNodes.filter((n) => n.type === "origin").length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>加工厂:</span>
                    <span className="font-medium">{filteredNodes.filter((n) => n.type === "process").length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>仓库:</span>
                    <span className="font-medium">{filteredNodes.filter((n) => n.type === "storage").length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>目的地:</span>
                    <span className="font-medium">{filteredNodes.filter((n) => n.type === "destination").length}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 地图区域 */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>节点分布地图</CardTitle>
              <CardDescription>点击标记查看详细信息</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-[600px] w-full" />
              ) : (
                <div className="h-[600px] w-full rounded-lg overflow-hidden">
                  <MapView
                    nodes={filteredNodes}
                    onNodeClick={(node) => setSelectedNode(node)}
                    getNodeTypeColor={getNodeTypeColor}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* 右侧信息抽屉 */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>节点信息</CardTitle>
              <CardDescription>
                {selectedNode ? selectedNode.name : "点击地图标记查看"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedNode ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">节点类型</p>
                    <Badge style={{ backgroundColor: getNodeTypeColor(selectedNode.type) }}>
                      {getNodeTypeName(selectedNode.type)}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">地址</p>
                    <p className="text-sm font-medium">{selectedNode.location.address}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">坐标</p>
                    <p className="text-sm font-mono">
                      {selectedNode.location.lat.toFixed(4)}, {selectedNode.location.lng.toFixed(4)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">涉及批次数</p>
                    <p className="text-2xl font-bold">{selectedNode.batchCount}</p>
                  </div>
                  {selectedNode.recentQcResult !== undefined && (
                    <div>
                      <p className="text-sm text-muted-foreground">最近质检结果</p>
                      <p className="text-lg font-semibold">
                        {(selectedNode.recentQcResult * 100).toFixed(1)}%
                      </p>
                    </div>
                  )}
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium mb-2">相关批次</p>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {batches.slice(0, 5).map((batch) => (
                        <div key={batch.id} className="flex items-center gap-2 text-sm p-2 rounded border">
                          <Package className="h-4 w-4 text-muted-foreground" />
                          <div className="flex-1 min-w-0">
                            <p className="font-mono text-xs truncate">{batch.traceCode}</p>
                            <p className="text-xs text-muted-foreground">
                              {getProductTypeLabel(batch)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <MapPin className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>点击地图上的标记查看节点信息</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
