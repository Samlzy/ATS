"use client"

import { useEffect, useState } from "react"
import { getBatchById, getBatchTrace } from "@/data/static-api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  MapPin,
  Calendar,
  User,
  FileText,
  Download,
  CheckCircle2,
  AlertTriangle,
  Package,
  Factory,
  Truck,
  ShoppingCart,
  Warehouse,
  FlaskConical,
  Sprout,
} from "lucide-react"
import { formatDate, formatDateTime, getProductTypeLabel } from "@/lib/utils"
import { ProductBatch, TraceEvent } from "@/lib/types"
import dynamic from "next/dynamic"

const MapComponent = dynamic(() => import("@/components/trace-map"), { ssr: false })

export default function ProductDetailClient({ id }: { id: string }) {
  const [batch, setBatch] = useState<ProductBatch | null>(null)
  const [events, setEvents] = useState<TraceEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [reportDialogOpen, setReportDialogOpen] = useState(false)
  const [selectedReport, setSelectedReport] = useState<any>(null)

  useEffect(() => {
    const batchData = getBatchById(id)
    const eventsData = batchData ? getBatchTrace(id) : []
    setBatch(batchData)
    setEvents(eventsData)
    setLoading(false)
  }, [id])

  const getStageIcon = (stage: string) => {
    const icons: Record<string, any> = {
      origin: MapPin,
      input: Sprout,
      harvest: Package,
      process: Factory,
      qc: FlaskConical,
      storage: Warehouse,
      transport: Truck,
      sale: ShoppingCart,
    }
    return icons[stage] || Package
  }

  const getStageColor = (stage: string) => {
    const colors: Record<string, string> = {
      origin: "bg-blue-500",
      input: "bg-green-500",
      harvest: "bg-yellow-500",
      process: "bg-purple-500",
      qc: "bg-red-500",
      storage: "bg-orange-500",
      transport: "bg-indigo-500",
      sale: "bg-pink-500",
    }
    return colors[stage] || "bg-gray-500"
  }

  const getStageName = (stage: string) => {
    const names: Record<string, string> = {
      origin: "产地信息",
      input: batch?.type === "wheat" ? "投入品记录" : "饲料记录",
      harvest: batch?.type === "wheat" ? "采收" : "收集",
      process: batch?.type === "wheat" ? "加工（磨粉）" : "加工（分级清洗）",
      qc: "质检",
      storage: "仓储",
      transport: "运输",
      sale: "销售",
    }
    return names[stage] || stage
  }

  const handleViewReport = (event: TraceEvent) => {
    if (event.attachments && event.attachments.length > 0) {
      setSelectedReport({ event, batch })
      setReportDialogOpen(true)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  if (!batch) {
    return <div className="text-center py-12">批次未找到</div>
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      normal: "default",
      warning: "secondary",
      recall: "destructive",
    }
    return (
      <Badge variant={variants[status] || "default"}>
        {status === "normal" ? "正常" : status === "warning" ? "预警" : "召回"}
      </Badge>
    )
  }

  const getRiskBadge = (level: string) => {
    const colors: Record<string, string> = {
      low: "bg-green-500",
      medium: "bg-yellow-500",
      high: "bg-red-500",
    }
    return (
      <Badge className={colors[level] || "bg-gray-500"}>
        {level === "low" ? "低" : level === "medium" ? "中" : "高"}
      </Badge>
    )
  }

  const mapLocations = events
    .filter((e) => e.location)
    .map((e) => ({
      ...e.location!,
      stage: e.stage,
      title: getStageName(e.stage),
    }))

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{batch.name}</CardTitle>
              <CardDescription className="mt-2">批次号: {batch.traceCode}</CardDescription>
            </div>
            <div className="flex gap-2">
              {getStatusBadge(batch.status)}
              {getRiskBadge(batch.riskLevel)}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <Package className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">产品类型</p>
                <p className="font-medium">{getProductTypeLabel(batch)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">产地</p>
                <p className="font-medium">
                  {batch.origin.province}
                  {batch.origin.city}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">负责人/主体</p>
                <p className="font-medium">{batch.ownerEntity.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">生产日期</p>
                <p className="font-medium">{formatDate(batch.dates.producedAt)}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm text-muted-foreground">质检结论</p>
              <p className="font-medium">通过率: {(batch.metrics.qcPassRate * 100).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">数量</p>
              <p className="font-medium">{batch.metrics.quantityKg.toLocaleString()} kg</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">碳排放估算</p>
              <p className="font-medium">{batch.metrics.carbonEstimateKgCO2e?.toFixed(2)} kg CO₂e</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>溯源时间线</CardTitle>
              <CardDescription>完整的生产流通链路</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
                <div className="space-y-6">
                  {events.map((event, idx) => {
                    const Icon = getStageIcon(event.stage)
                    return (
                      <div key={event.id} className="relative flex gap-4">
                        <div
                          className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full ${getStageColor(event.stage)} text-white`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1 pb-6">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">{getStageName(event.stage)}</h4>
                            <span className="text-sm text-muted-foreground">
                              {formatDateTime(event.timestamp)}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">{event.description}</p>
                          {event.location && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              位置: {event.location.name} ({event.location.lat.toFixed(4)}, {event.location.lng.toFixed(4)})
                            </p>
                          )}
                          {event.attachments && event.attachments.length > 0 && (
                            <div className="mt-2 flex gap-2">
                              {event.attachments.map((att, attIdx) => (
                                <Button
                                  key={attIdx}
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleViewReport(event)}
                                >
                                  <FileText className="h-4 w-4 mr-1" />
                                  {att.name}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>链路地图</CardTitle>
              <CardDescription>批次流转路径</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 w-full rounded-lg overflow-hidden">
                <MapComponent locations={mapLocations} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>风险与合规</CardTitle>
          <CardDescription>预警事件与处理状态</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {batch.status === "normal" ? (
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle2 className="h-5 w-5" />
                <span>当前无预警事件，批次状态正常</span>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-yellow-600">
                  <AlertTriangle className="h-5 w-5" />
                  <span className="font-medium">存在预警事件</span>
                </div>
                <div className="rounded-lg border p-4">
                  <p className="text-sm">
                    <strong>状态:</strong> {batch.status === "warning" ? "预警中" : "已召回"}
                  </p>
                  <p className="text-sm mt-1">
                    <strong>风险等级:</strong>{" "}
                    {batch.riskLevel === "low" ? "低" : batch.riskLevel === "medium" ? "中" : "高"}
                  </p>
                  {batch.status === "recall" && (
                    <p className="text-sm mt-1 text-red-600">
                      <strong>处理措施:</strong> 已启动召回程序
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>检验报告</DialogTitle>
            <DialogDescription>
              批次: {selectedReport?.batch?.traceCode} | 时间:{" "}
              {selectedReport?.event ? formatDateTime(selectedReport.event.timestamp) : ""}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg border p-4">
              <h4 className="font-semibold mb-2">报告信息</h4>
              <p className="text-sm text-muted-foreground">
                这是模拟的检验报告数据。在实际系统中，这里会显示真实的PDF预览或图片。
              </p>
              <div className="mt-4 space-y-2">
                <p className="text-sm">
                  <strong>质检通过率:</strong>{" "}
                  {selectedReport?.batch?.metrics?.qcPassRate
                    ? `${(selectedReport.batch.metrics.qcPassRate * 100).toFixed(1)}%`
                    : "N/A"}
                </p>
                <p className="text-sm">
                  <strong>检验项目:</strong> 微生物检测、农药残留、重金属含量、营养成分
                </p>
                <p className="text-sm">
                  <strong>检验结论:</strong> 符合国家标准
                </p>
              </div>
            </div>
            {selectedReport?.event?.attachments?.map((att: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{att.name}</span>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-1" />
                  下载
                </Button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
