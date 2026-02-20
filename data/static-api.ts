/**
 * 静态数据层：与 API 路由返回相同结构，用于 GitHub Pages 等纯静态部署（无 Node 服务）。
 */
import { mockData } from "@/data/mock-data"
import { getProductTypeLabel } from "@/lib/utils"

export function getSummaryData() {
  const { batches, traceEvents, alerts } = mockData
  const now = new Date()
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  const activeBatches = batches.filter(b => b.status !== "recall").length
  const uniqueOrigins = new Set(batches.map(b => `${b.origin.province}-${b.origin.city}`)).size
  const recentBatches = batches.filter(b => new Date(b.dates.producedAt) >= thirtyDaysAgo)
  const avgQcRate = recentBatches.length > 0
    ? recentBatches.reduce((sum, b) => sum + b.metrics.qcPassRate, 0) / recentBatches.length
    : 0
  const alertCount = alerts.filter(a => a.status === "open" || a.status === "processing").length

  const dailyData: Record<string, { produced: number; shipped: number }> = {}
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
    const dateStr = date.toISOString().split("T")[0]
    dailyData[dateStr] = { produced: 0, shipped: 0 }
  }
  batches.forEach(batch => {
    const producedDate = new Date(batch.dates.producedAt).toISOString().split("T")[0]
    const shippedDate = batch.dates.shippedAt ? new Date(batch.dates.shippedAt).toISOString().split("T")[0] : null
    if (dailyData[producedDate]) dailyData[producedDate].produced += batch.metrics.quantityKg
    if (shippedDate && dailyData[shippedDate]) dailyData[shippedDate].shipped += batch.metrics.quantityKg
  })
  const trendData = Object.entries(dailyData).map(([date, values]) => ({
    date,
    produced: Math.round(values.produced),
    shipped: Math.round(values.shipped),
  }))

  const wheatByColor: Record<string, number> = {}
  const WHEAT_COLORS = ["red", "black", "green", "purple", "brown", "white"] as const
  const WHEAT_COLOR_NAMES: Record<string, string> = {
    red: "红", black: "黑", green: "绿", purple: "紫", brown: "咖啡", white: "白",
  }
  batches.forEach(b => {
    if (b.type === "wheat") {
      const c = b.wheatColor || "red"
      wheatByColor[c] = (wheatByColor[c] || 0) + 1
    }
  })
  const eggCount = batches.filter(b => b.type === "egg").length
  const stageQcRates = { origin: 0.95, process: 0.92, storage: 0.88, transport: 0.90 }
  const recentAlerts = alerts
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10)
    .map(alert => {
      const batch = batches.find(b => b.id === alert.batchId)!
      return {
        ...alert,
        batchCode: batch.traceCode,
        productType: getProductTypeLabel(batch),
      }
    })

  const productDistribution = [
    ...WHEAT_COLORS.filter(c => (wheatByColor[c] || 0) > 0).map(c => ({
      name: `中国特麦（${WHEAT_COLOR_NAMES[c]}）`,
      value: wheatByColor[c] || 0,
    })),
    { name: "鸡蛋", value: eggCount },
  ]

  return {
    kpi: {
      activeBatches,
      uniqueOrigins,
      avgQcRate: Number(avgQcRate.toFixed(2)),
      alertCount,
    },
    trendData,
    productDistribution,
    qcByStage: Object.entries(stageQcRates).map(([stage, rate]) => ({
      stage: stage === "origin" ? "产地" : stage === "process" ? "加工" : stage === "storage" ? "仓储" : "运输",
      rate: Number(rate.toFixed(2)),
    })),
    recentAlerts,
  }
}

export function getAnalyticsData(productType?: string) {
  const { batches, alerts } = mockData
  let filteredBatches = productType && (productType === "wheat" || productType === "egg")
    ? batches.filter(b => b.type === productType)
    : batches

  const provinceCounts: Record<string, number> = {}
  filteredBatches.forEach(batch => {
    provinceCounts[batch.origin.province] = (provinceCounts[batch.origin.province] || 0) + 1
  })
  const topProvinces = Object.entries(provinceCounts)
    .map(([province, count]) => ({ province, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)

  const filteredAlerts = alerts.filter(a => filteredBatches.some(b => b.id === a.batchId))
  const alertCategoryCounts: Record<string, number> = {}
  filteredAlerts.forEach(alert => {
    alertCategoryCounts[alert.category] = (alertCategoryCounts[alert.category] || 0) + 1
  })
  const alertDistribution = Object.entries(alertCategoryCounts).map(([category, count]) => ({
    category: category === "quality" ? "质量" : category === "temperature" ? "温度" : category === "contamination" ? "污染" : category === "delay" ? "延迟" : "其他",
    count,
  }))

  const trackingDurations = filteredBatches
    .filter(b => b.dates.producedAt && b.dates.soldAt)
    .map(batch => {
      const start = new Date(batch.dates.producedAt)
      const end = new Date(batch.dates.soldAt!)
      return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    })
  const avgDuration = trackingDurations.length > 0
    ? trackingDurations.reduce((sum, d) => sum + d, 0) / trackingDurations.length
    : 0

  return {
    topProvinces,
    alertDistribution,
    trackingDuration: {
      average: Number(avgDuration.toFixed(1)),
      data: trackingDurations,
    },
  }
}

export function getMapNodesData() {
  const { batches, traceEvents } = mockData
  const nodes: Record<string, {
    id: string
    type: "origin" | "process" | "storage" | "destination"
    name: string
    location: { lat: number; lng: number; address: string }
    batchCount: number
    recentQcResult?: number
  }> = {}

  batches.forEach(batch => {
    const originKey = `origin-${batch.origin.lat}-${batch.origin.lng}`
    if (!nodes[originKey]) {
      nodes[originKey] = {
        id: originKey,
        type: "origin",
        name: batch.origin.name,
        location: { lat: batch.origin.lat, lng: batch.origin.lng, address: batch.origin.address },
        batchCount: 0,
      }
    }
    nodes[originKey].batchCount++

    const batchEvents = traceEvents.filter(e => e.batchId === batch.id)
    batchEvents.forEach(event => {
      if (event.location && event.stage !== "origin") {
        let nodeType: "process" | "storage" | "destination" = "process"
        if (event.stage === "storage") nodeType = "storage"
        if (event.stage === "sale") nodeType = "destination"
        const nodeKey = `${nodeType}-${event.location.lat}-${event.location.lng}`
        if (!nodes[nodeKey]) {
          nodes[nodeKey] = {
            id: nodeKey,
            type: nodeType,
            name: event.location.name,
            location: {
              lat: event.location.lat,
              lng: event.location.lng,
              address: event.location.address,
            },
            batchCount: 0,
          }
        }
        nodes[nodeKey].batchCount++
        if (event.stage === "qc" && batch.metrics.qcPassRate) {
          nodes[nodeKey].recentQcResult = batch.metrics.qcPassRate
        }
      }
    })
  })
  return Object.values(nodes)
}

export interface BatchesFilters {
  type?: string
  q?: string
  province?: string
  status?: string
  sortBy?: string
  sortOrder?: string
}

export function getBatchesData(filters: BatchesFilters = {}) {
  const { batches } = mockData
  let filtered = [...batches]

  const { type, q, province, status, sortBy = "date", sortOrder = "desc" } = filters
  if (type && (type === "wheat" || type === "egg")) {
    filtered = filtered.filter(b => b.type === type)
  }
  if (q) {
    const query = q.toLowerCase()
    filtered = filtered.filter(b =>
      b.traceCode.toLowerCase().includes(query) ||
      b.name.toLowerCase().includes(query) ||
      b.origin.province.includes(query) ||
      b.origin.city.includes(query)
    )
  }
  if (province) filtered = filtered.filter(b => b.origin.province === province)
  if (status && (status === "normal" || status === "warning" || status === "recall")) {
    filtered = filtered.filter(b => b.status === status)
  }

  filtered.sort((a, b) => {
    let comparison = 0
    if (sortBy === "date") {
      comparison = new Date(a.dates.producedAt).getTime() - new Date(b.dates.producedAt).getTime()
    } else if (sortBy === "risk") {
      const riskOrder = { low: 1, medium: 2, high: 3 }
      comparison = riskOrder[a.riskLevel] - riskOrder[b.riskLevel]
    } else if (sortBy === "status") {
      const statusOrder = { normal: 1, warning: 2, recall: 3 }
      comparison = statusOrder[a.status] - statusOrder[b.status]
    }
    return sortOrder === "desc" ? -comparison : comparison
  })
  return filtered
}

export function getBatchById(id: string) {
  const { batches } = mockData
  return batches.find(b => b.id === id) ?? null
}

export function getBatchTrace(id: string) {
  const { traceEvents } = mockData
  return traceEvents
    .filter(e => e.batchId === id)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
}

export function getAllBatchIds(): string[] {
  return mockData.batches.map(b => b.id)
}
