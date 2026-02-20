"use client"

import { useEffect, useState } from "react"
import { getAnalyticsData } from "@/data/static-api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const COLORS = ["#3b82f6", "#60a5fa", "#93c5fd", "#cbd5e1", "#e2e8f0"]

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [productType, setProductType] = useState<string>("all")

  useEffect(() => {
    setLoading(true)
    try {
      const type = productType !== "all" ? productType : undefined
      setData(getAnalyticsData(type))
    } finally {
      setLoading(false)
    }
  }, [productType])

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-96 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  if (!data) {
    return <div className="text-center py-12">数据加载失败</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">统计分析</h1>
        <Tabs value={productType} onValueChange={setProductType}>
          <TabsList>
            <TabsTrigger value="all">全部</TabsTrigger>
            <TabsTrigger value="wheat">中国特麦</TabsTrigger>
            <TabsTrigger value="egg">鸡蛋</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* 产地分布统计 */}
      <Card>
        <CardHeader>
          <CardTitle>产地分布统计</CardTitle>
          <CardDescription>Top 10 产地/省份</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data.topProvinces}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="province" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 预警类型分布 */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>预警类型分布</CardTitle>
            <CardDescription>各类型预警事件统计</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.alertDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {data.alertDistribution.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>预警类型分布（条形图）</CardTitle>
            <CardDescription>各类型预警事件数量</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.alertDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="category" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* 批次追踪耗时 */}
      <Card>
        <CardHeader>
          <CardTitle>批次追踪耗时</CardTitle>
          <CardDescription>从产地到销售的平均天数</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="text-3xl font-bold text-primary">{data.trackingDuration.average} 天</div>
            <p className="text-sm text-muted-foreground mt-1">平均追踪时长</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.trackingDuration.data.map((d: number, idx: number) => ({ day: idx + 1, duration: d }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" label={{ value: "批次序号", position: "insideBottom", offset: -5 }} />
              <YAxis label={{ value: "天数", angle: -90, position: "insideLeft" }} />
              <Tooltip />
              <Bar dataKey="duration" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
