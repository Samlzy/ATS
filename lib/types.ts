export type ProductType = "wheat" | "egg"
/** 中国特麦按颜色区分：红、黑、绿、紫、咖啡、白 */
export type WheatColor = "red" | "black" | "green" | "purple" | "brown" | "white"
export type BatchStatus = "normal" | "warning" | "recall"
export type RiskLevel = "low" | "medium" | "high"
export type TraceStage = "origin" | "input" | "harvest" | "process" | "qc" | "storage" | "transport" | "sale"
export type AlertCategory = "quality" | "temperature" | "contamination" | "delay" | "other"
export type AlertStatus = "open" | "processing" | "resolved" | "closed"

export interface Location {
  name: string
  province: string
  city: string
  address: string
  lat: number
  lng: number
}

export interface OwnerEntity {
  name: string
  contact: string
}

export interface ProductBatch {
  id: string
  traceCode: string
  type: ProductType
  /** 小麦批次按颜色区分，仅 type===wheat 时有值 */
  wheatColor?: WheatColor
  name: string
  origin: Location
  ownerEntity: OwnerEntity
  dates: {
    producedAt: string
    processedAt?: string
    shippedAt?: string
    soldAt?: string
  }
  status: BatchStatus
  riskLevel: RiskLevel
  metrics: {
    quantityKg: number
    qcPassRate: number
    carbonEstimateKgCO2e?: number
  }
  currentStage: string
}

export interface TraceEvent {
  id: string
  batchId: string
  stage: TraceStage
  timestamp: string
  title: string
  description: string
  location?: Location
  attachments?: Array<{
    name: string
    url: string
    type: "pdf" | "image"
  }>
}

export interface AlertEvent {
  id: string
  batchId: string
  timestamp: string
  category: AlertCategory
  level: RiskLevel
  status: AlertStatus
  title: string
  description: string
  actionTaken?: string
}
