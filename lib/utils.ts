import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ProductBatch } from "@/lib/types"

/** 中国特麦颜色与中文对应 */
export const WHEAT_COLOR_LABELS: Record<string, string> = {
  red: "红",
  black: "黑",
  green: "绿",
  purple: "紫",
  brown: "咖啡",
  white: "白",
}

/** 根据批次类型与小麦颜色返回展示名称，如 中国特麦（红）、鸡蛋 */
export function getProductTypeLabel(batch: ProductBatch): string {
  if (batch.type === "egg") return "鸡蛋"
  const color = batch.wheatColor || "red"
  return `中国特麦（${WHEAT_COLOR_LABELS[color] || color}）`
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}
