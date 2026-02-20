"use client"

import { useEffect, useState } from "react"
import { getSummaryData } from "@/data/static-api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Package, MapPin, CheckCircle2, AlertTriangle } from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { formatDateTime } from "@/lib/utils"

const COLORS = ["#dc2626", "#1f2937", "#16a34a", "#7c3aed", "#78350f", "#f8fafc", "#3b82f6"]

export default function DashboardPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      setData(getSummaryData())
    } finally {
      setLoading(false)
    }
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (!data) {
    return <div className="text-center py-12">数据加载失败</div>
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      open: "destructive",
      processing: "secondary",
      resolved: "default",
      closed: "default",
    }
    return (
      <Badge variant={variants[status] || "default"}>
        {status === "open" ? "待处理" : status === "processing" ? "处理中" : status === "resolved" ? "已解决" : "已关闭"}
      </Badge>
    )
  }

  const getLevelBadge = (level: string) => {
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

  return (
    <div className="space-y-6">
      {/* KPI 卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">在售批次数</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.kpi.activeBatches}</div>
            <p className="text-xs text-muted-foreground">当前正常在售批次</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">覆盖产地数</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.kpi.uniqueOrigins}</div>
            <p className="text-xs text-muted-foreground">不同产地/城市</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">近30天质检通过率</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(data.kpi.avgQcRate * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">平均通过率</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">预警事件数</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.kpi.alertCount}</div>
            <p className="text-xs text-muted-foreground">待处理/处理中</p>
          </CardContent>
        </Card>
      </div>

      {/* 图表区域 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>近30天产量/出货量趋势</CardTitle>
            <CardDescription>每日产量与出货量对比</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={data.trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(value) => value.slice(5)} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="produced" stackId="1" stroke="#3b82f6" fill="#3b82f6" name="产量(kg)" />
                <Area type="monotone" dataKey="shipped" stackId="1" stroke="#60a5fa" fill="#60a5fa" name="出货量(kg)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>产品类型占比</CardTitle>
            <CardDescription>中国特麦 vs 鸡蛋</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.productDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {data.productDistribution.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>质检通过率按环节</CardTitle>
          <CardDescription>各环节质检通过率统计</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.qcByStage}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis domain={[0, 1]} tickFormatter={(value) => `${(value * 100).toFixed(0)}%`} />
              <Tooltip formatter={(value: number) => `${(value * 100).toFixed(1)}%`} />
              <Bar dataKey="rate" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近预警列表 */}
      <Card>
        <CardHeader>
          <CardTitle>最近预警</CardTitle>
          <CardDescription>最近10条预警事件</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>时间</TableHead>
                <TableHead>批次</TableHead>
                <TableHead>类型</TableHead>
                <TableHead>等级</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>标题</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.recentAlerts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    暂无预警事件
                  </TableCell>
                </TableRow>
              ) : (
                data.recentAlerts.map((alert: any) => (
                  <TableRow key={alert.id}>
                    <TableCell>{formatDateTime(alert.timestamp)}</TableCell>
                    <TableCell className="font-mono text-sm">{alert.batchCode}</TableCell>
                    <TableCell>{alert.productType}</TableCell>
                    <TableCell>{getLevelBadge(alert.level)}</TableCell>
                    <TableCell>{getStatusBadge(alert.status)}</TableCell>
                    <TableCell>{alert.title}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
