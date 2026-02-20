import { ProductBatch, TraceEvent, AlertEvent, ProductType, TraceStage, WheatColor } from "@/lib/types"
import { WHEAT_COLOR_LABELS } from "@/lib/utils"

const WHEAT_COLORS: WheatColor[] = ["red", "black", "green", "purple", "brown", "white"]

// 中国省份和城市数据
const provinces = ["河南省", "山东省", "河北省", "江苏省", "安徽省", "湖北省", "湖南省", "四川省"]
const cities: Record<string, string[]> = {
  "河南省": ["郑州市", "洛阳市", "新乡市", "开封市"],
  "山东省": ["济南市", "青岛市", "潍坊市", "临沂市"],
  "河北省": ["石家庄市", "保定市", "唐山市", "邯郸市"],
  "江苏省": ["南京市", "苏州市", "徐州市", "无锡市"],
  "安徽省": ["合肥市", "芜湖市", "蚌埠市", "阜阳市"],
  "湖北省": ["武汉市", "襄阳市", "宜昌市", "荆州市"],
  "湖南省": ["长沙市", "株洲市", "湘潭市", "衡阳市"],
  "四川省": ["成都市", "绵阳市", "德阳市", "南充市"],
}

// 生成随机坐标（中国境内）
function randomLatLng(province: string): { lat: number; lng: number } {
  const ranges: Record<string, { lat: [number, number]; lng: [number, number] }> = {
    "河南省": { lat: [33.5, 36.5], lng: [110.5, 116.5] },
    "山东省": { lat: [34.5, 38.5], lng: [114.5, 122.5] },
    "河北省": { lat: [36.0, 42.5], lng: [113.5, 119.5] },
    "江苏省": { lat: [30.5, 35.5], lng: [116.5, 121.5] },
    "安徽省": { lat: [29.5, 34.5], lng: [114.5, 119.5] },
    "湖北省": { lat: [29.0, 33.5], lng: [108.5, 116.5] },
    "湖南省": { lat: [24.5, 30.5], lng: [108.5, 114.5] },
    "四川省": { lat: [26.0, 34.5], lng: [97.5, 110.5] },
  }
  const range = ranges[province] || ranges["河南省"]
  return {
    lat: Number((Math.random() * (range.lat[1] - range.lat[0]) + range.lat[0]).toFixed(6)),
    lng: Number((Math.random() * (range.lng[1] - range.lng[0]) + range.lng[0]).toFixed(6)),
  }
}

// 生成溯源码
function generateTraceCode(type: ProductType, index: number): string {
  const prefix = type === "wheat" ? "WH" : "EG"
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "")
  return `${prefix}${date}${String(index).padStart(6, "0")}`
}

// 生成批次数据
function generateBatch(index: number, type: ProductType): ProductBatch {
  const province = provinces[Math.floor(Math.random() * provinces.length)]
  const city = cities[province][Math.floor(Math.random() * cities[province].length)]
  const coords = randomLatLng(province)
  
  const producedDate = new Date()
  producedDate.setDate(producedDate.getDate() - Math.floor(Math.random() * 90))
  const processedDate = new Date(producedDate)
  processedDate.setDate(processedDate.getDate() + Math.floor(Math.random() * 5) + 1)
  const shippedDate = new Date(processedDate)
  shippedDate.setDate(shippedDate.getDate() + Math.floor(Math.random() * 10) + 1)
  const soldDate = new Date(shippedDate)
  soldDate.setDate(soldDate.getDate() + Math.floor(Math.random() * 15) + 1)

  const statuses: Array<"normal" | "warning" | "recall"> = ["normal", "normal", "normal", "warning", "recall"]
  const status = statuses[Math.floor(Math.random() * statuses.length)]
  const riskLevels: Array<"low" | "medium" | "high"> = ["low", "low", "medium", "medium", "high"]
  const riskLevel = status === "normal" ? riskLevels[0] : riskLevels[Math.floor(Math.random() * riskLevels.length)]

  const wheatColor = type === "wheat" ? WHEAT_COLORS[index % WHEAT_COLORS.length] : undefined
  const colorLabel = wheatColor ? WHEAT_COLOR_LABELS[wheatColor] : ""
  const name = type === "wheat"
    ? `中国特麦（${colorLabel}） ${province}${city}${index}号批次`
    : `新鲜鸡蛋 ${province}${city}${index}号批次`

  return {
    id: `batch-${index}`,
    traceCode: generateTraceCode(type, index),
    type,
    ...(type === "wheat" && wheatColor ? { wheatColor } : {}),
    name,
    origin: {
      name: type === "wheat" ? `${province}${city}中国特麦种植基地` : `${province}${city}养鸡场`,
      province,
      city,
      address: `${province}${city}${Math.floor(Math.random() * 100) + 1}号`,
      ...coords,
    },
    ownerEntity: {
      name: type === "wheat" ? `${province}农业合作社` : `${province}禽业有限公司`,
      contact: `138${Math.floor(Math.random() * 100000000).toString().padStart(8, "0")}`,
    },
    dates: {
      producedAt: producedDate.toISOString(),
      processedAt: processedDate.toISOString(),
      shippedAt: shippedDate.toISOString(),
      soldAt: soldDate.toISOString(),
    },
    status,
    riskLevel,
    metrics: {
      quantityKg: type === "wheat" 
        ? Math.floor(Math.random() * 50000) + 10000
        : Math.floor(Math.random() * 5000) + 1000,
      qcPassRate: status === "normal" 
        ? Number((Math.random() * 0.1 + 0.9).toFixed(2))
        : Number((Math.random() * 0.3 + 0.6).toFixed(2)),
      carbonEstimateKgCO2e: Number((Math.random() * 1000 + 500).toFixed(2)),
    },
    currentStage: Math.random() > 0.5 ? "运输中" : "已销售",
  }
}

// 生成时间线事件
function generateTraceEvents(batchId: string, batch: ProductBatch, type: ProductType): TraceEvent[] {
  const events: TraceEvent[] = []
  const stages: TraceStage[] = ["origin", "input", "harvest", "process", "qc", "storage", "transport", "sale"]
  
  let currentDate = new Date(batch.dates.producedAt)
  
  stages.forEach((stage, idx) => {
    if (idx > 0) {
      currentDate.setDate(currentDate.getDate() + Math.floor(Math.random() * 5) + 1)
    }
    
    const stageNames: Record<TraceStage, string> = {
      origin: "产地信息",
      input: type === "wheat" ? "投入品记录" : "饲料记录",
      harvest: type === "wheat" ? "采收" : "收集",
      process: type === "wheat" ? "加工（磨粉）" : "加工（分级清洗）",
      qc: "质检",
      storage: "仓储",
      transport: "运输",
      sale: "销售",
    }
    
    const descriptions: Record<TraceStage, string> = {
      origin: `产地：${batch.origin.name}，坐标：${batch.origin.lat}, ${batch.origin.lng}`,
      input: type === "wheat" 
        ? `使用有机肥料，无农药残留，符合绿色标准`
        : `使用优质饲料，营养成分达标，无添加剂`,
      harvest: type === "wheat"
        ? `采收日期：${new Date(currentDate).toLocaleDateString()}，采收量：${batch.metrics.quantityKg}kg`
        : `收集日期：${new Date(currentDate).toLocaleDateString()}，收集量：${batch.metrics.quantityKg}kg`,
      process: type === "wheat"
        ? `磨粉加工完成，出粉率：${Number((Math.random() * 0.1 + 0.7).toFixed(2))}`
        : `分级清洗完成，合格率：${Number((Math.random() * 0.1 + 0.85).toFixed(2))}`,
      qc: `质检通过率：${(batch.metrics.qcPassRate * 100).toFixed(1)}%，检验报告已生成`,
      storage: `仓储环境：温度 ${Math.floor(Math.random() * 5) + 18}°C，湿度 ${Math.floor(Math.random() * 10) + 60}%`,
      transport: `运输起点：${batch.origin.city}，承运方：${batch.ownerEntity.name}物流部`,
      sale: `销售目的地：${provinces[Math.floor(Math.random() * provinces.length)]}，经销商：${batch.ownerEntity.name}`,
    }
    
    const event: TraceEvent = {
      id: `event-${batchId}-${idx}`,
      batchId,
      stage,
      timestamp: currentDate.toISOString(),
      title: stageNames[stage],
      description: descriptions[stage],
      location: idx === 0 ? batch.origin : {
        name: `${batch.origin.province}${batch.origin.city}${stage === "process" ? "加工厂" : stage === "storage" ? "仓库" : "物流中心"}`,
        province: batch.origin.province,
        city: batch.origin.city,
        address: `${batch.origin.city}${Math.floor(Math.random() * 100) + 1}号`,
        ...randomLatLng(batch.origin.province),
      },
    }
    
    if (stage === "qc") {
      event.attachments = [
        {
          name: `质检报告-${batch.traceCode}.pdf`,
          url: `/api/reports/${batchId}.pdf`,
          type: "pdf",
        },
        {
          name: `质检照片-${batch.traceCode}.jpg`,
          url: `/api/reports/${batchId}.jpg`,
          type: "image",
        },
      ]
    }
    
    events.push(event)
  })
  
  return events
}

// 生成预警事件
function generateAlerts(batches: ProductBatch[]): AlertEvent[] {
  const alerts: AlertEvent[] = []
  const alertCategories: Array<"quality" | "temperature" | "contamination" | "delay" | "other"> = 
    ["quality", "temperature", "contamination", "delay", "other"]
  
  batches.filter(b => b.status !== "normal").forEach((batch, idx) => {
    const category = alertCategories[Math.floor(Math.random() * alertCategories.length)]
    const alertDate = new Date(batch.dates.producedAt)
    alertDate.setDate(alertDate.getDate() + Math.floor(Math.random() * 30))
    
    const titles: Record<string, string> = {
      quality: "质检异常",
      temperature: "温度超标",
      contamination: "污染风险",
      delay: "运输延迟",
      other: "其他异常",
    }
    
    const descriptions: Record<string, string> = {
      quality: `批次 ${batch.traceCode} 质检通过率低于标准值`,
      temperature: `批次 ${batch.traceCode} 仓储温度异常，超出安全范围`,
      contamination: `批次 ${batch.traceCode} 检测到潜在污染风险`,
      delay: `批次 ${batch.traceCode} 运输环节出现延迟`,
      other: `批次 ${batch.traceCode} 出现异常情况，需要关注`,
    }
    
    alerts.push({
      id: `alert-${idx}`,
      batchId: batch.id,
      timestamp: alertDate.toISOString(),
      category,
      level: batch.riskLevel,
      status: batch.status === "recall" ? "closed" : Math.random() > 0.5 ? "processing" : "open",
      title: titles[category],
      description: descriptions[category],
      actionTaken: batch.status === "recall" ? "已召回处理" : batch.status === "warning" ? "已通知相关部门" : undefined,
    })
  })
  
  return alerts
}

// 生成所有数据
export function generateMockData() {
  const batches: ProductBatch[] = []
  const traceEvents: TraceEvent[] = []
  
  // 生成12个中国特麦批次（红/黑/绿/紫/咖啡/白）和12个鸡蛋批次
  for (let i = 1; i <= 24; i++) {
    const type: ProductType = i <= 12 ? "wheat" : "egg"
    const batch = generateBatch(i, type)
    batches.push(batch)
    traceEvents.push(...generateTraceEvents(batch.id, batch, type))
  }
  
  const alerts = generateAlerts(batches)
  
  return { batches, traceEvents, alerts }
}

// 导出单例数据
export const mockData = generateMockData()
