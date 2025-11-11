"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function EditCoursePage() {
  const router = useRouter()
  const params = useParams()
  const courseId = params.id

  const [formData, setFormData] = useState({
    title: "Lập trình React cơ bản",
    description: "Học React từ cơ bản đến nâng cao với các ví dụ thực tế",
    category: "programming",
    price: "299000",
    status: "approved" as const,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    router.push("/courses")
  }

  const statusConfig = {
    pending: { label: "Chờ duyệt", color: "bg-yellow-100 text-yellow-800" },
    approved: { label: "Đã duyệt", color: "bg-green-100 text-green-800" },
    rejected: { label: "Từ chối", color: "bg-red-100 text-red-800" },
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/courses">
          <Button variant="ghost" size="icon">
            <ArrowLeft size={20} />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">Chỉnh sửa khóa học</h1>
          <p className="text-muted-foreground mt-2">Cập nhật thông tin khóa học</p>
        </div>
        <Badge className={statusConfig[formData.status].color}>{statusConfig[formData.status].label}</Badge>
      </div>

      {/* Form */}
      <div className="max-w-2xl">
        <Card className="border-border">
          <CardHeader className="bg-muted">
            <CardTitle>Thông tin khóa học</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium mb-2">Tên khóa học</label>
                <Input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="border-border"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium mb-2">Mô tả</label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="border-border"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-2">Danh mục</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="programming">Lập trình</option>
                  <option value="design">Thiết kế</option>
                  <option value="business">Kinh doanh</option>
                  <option value="marketing">Marketing</option>
                  <option value="other">Khác</option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium mb-2">Giá khóa học</label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    min="0"
                    className="border-border"
                  />
                  <span className="text-sm text-muted-foreground">đ</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Link href="/courses" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    Hủy
                  </Button>
                </Link>
                <Button type="submit" className="flex-1 bg-primary hover:bg-secondary text-primary-foreground">
                  Lưu thay đổi
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
