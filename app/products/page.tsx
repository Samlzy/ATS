"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { getBatchesData } from "@/data/static-api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { Eye, Download, QrCode } from "lucide-react"
import { formatDate, getProductTypeLabel } from "@/lib/utils"
import { ProductBatch } from "@/lib/types"
import Link from "next/link"

function ProductsPageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [batches, setBatches] = useState<ProductBatch[]>([])
  const [loading, setLoading] = useState(true)
  const [type, setType] = useState<string>(searchParams.get("type") || "all")
  const [province, setProvince] = useState<string>(searchParams.get("province") || "all")
  const [status, setStatus] = useState<string>(searchParams.get("status") || "all")
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get("q") || "")

  useEffect(() => {
    setLoading(true)
    try {
      const data = getBatchesData({
        type: type !== "all" ? type : undefined,
        province: province && province !== "all" ? province : undefined,
        status: status !== "all" ? status : undefined,
        q: searchQuery || undefined,
      })
      setBatches(data)
    } finally {
      setLoading(false)
    }
  }, [type, province, status, searchQuery])

  const handleExportCSV = () => {
    const headers = ["批次号", "产品类型", "产地", "生产日期", "当前环节", "状态", "风险等级"]
    const rows = batches.map((b) => [
      b.traceCode,
      getProductTypeLabel(b),
      `${b.origin.province}${b.origin.city}`,
      formatDate(b.dates.producedAt),
      b.currentStage,
      b.status === "normal" ? "正常" : b.status === "warning" ? "预警" : "召回",
      b.riskLevel === "low" ? "低" : b.riskLevel === "medium" ? "中" : "高",
    ])

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n")

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `批次列表_${new Date().toISOString().split("T")[0]}.csv`
    link.click()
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

  const provinces = Array.from(new Set(batches.map((b) => b.origin.province)))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">产品批次</h1>
        <Button onClick={handleExportCSV} variant="outline">
          <Download className="h-4 w-4 mr-2" />
          导出 CSV
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>筛选条件</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs value={type} onValueChange={setType}>
            <TabsList>
              <TabsTrigger value="all">全部</TabsTrigger>
              <TabsTrigger value="wheat">中国特麦</TabsTrigger>
              <TabsTrigger value="egg">鸡蛋</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm font-medium mb-2 block">关键字搜索</label>
              <Input
                placeholder="搜索批次号、产品名..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">产地省份</label>
              <Select value={province || "all"} onValueChange={setProvince}>
                <SelectTrigger>
                  <SelectValue placeholder="全部省份" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部省份</SelectItem>
                  {provinces.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">状态</label>
              <Select value={status || "all"} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="全部状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="normal">正常</SelectItem>
                  <SelectItem value="warning">预警</SelectItem>
                  <SelectItem value="recall">召回</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>批次列表</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : batches.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">暂无数据</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>批次号</TableHead>
                  <TableHead>产品类型</TableHead>
                  <TableHead>产地</TableHead>
                  <TableHead>生产日期</TableHead>
                  <TableHead>当前环节</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>风险等级</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {batches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell className="font-mono text-sm">{batch.traceCode}</TableCell>
                    <TableCell>{getProductTypeLabel(batch)}</TableCell>
                    <TableCell>
                      {batch.origin.province}
                      {batch.origin.city}
                    </TableCell>
                    <TableCell>{formatDate(batch.dates.producedAt)}</TableCell>
                    <TableCell>{batch.currentStage}</TableCell>
                    <TableCell>{getStatusBadge(batch.status)}</TableCell>
                    <TableCell>{getRiskBadge(batch.riskLevel)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Link href={`/products/${batch.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button variant="ghost" size="sm" title={`溯源码: ${batch.traceCode}`}>
                          <QrCode className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="space-y-6"><Skeleton className="h-12 w-64" /><Skeleton className="h-96 w-full" /></div>}>
      <ProductsPageContent />
    </Suspense>
  )
}
