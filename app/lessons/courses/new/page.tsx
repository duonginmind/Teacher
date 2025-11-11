"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Upload, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewCoursePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "programming",
    price: "0",
    image: null as File | null,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    router.push("/courses")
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
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tạo khóa học mới</h1>
          <p className="text-muted-foreground mt-2">Điền thông tin để tạo khóa học của bạn</p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-2xl">
        <Card className="border-border">
          <CardHeader className="bg-muted">
            <CardTitle>Thông tin khóa học</CardTitle>
            <CardDescription>Các trường có dấu * là bắt buộc</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium mb-2">Tên khóa học *</label>
                <Input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Nhập tên khóa học"
                  required
                  className="border-border"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium mb-2">Mô tả *</label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Mô tả chi tiết về khóa học"
                  required
                  rows={4}
                  className="border-border"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium mb-2">Ảnh bìa *</label>
                <div className="border-2 border-dashed border-accent rounded-lg p-8 text-center hover:bg-muted transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="image-upload"
                    required
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <Upload size={32} className="mx-auto text-accent mb-2" />
                    <p className="text-sm font-medium">Kéo thả ảnh hoặc click để chọn</p>
                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG, GIF (tối đa 5MB)</p>
                    {formData.image && <p className="text-sm text-primary mt-2 font-medium">{formData.image.name}</p>}
                  </label>
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-2">Danh mục *</label>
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
                <label className="block text-sm font-medium mb-2">Giá khóa học *</label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0"
                    min="0"
                    required
                    className="border-border"
                  />
                  <span className="text-sm text-muted-foreground">đ</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Nhập 0 để tạo khóa học miễn phí</p>
              </div>

              {/* Info Box */}
              <div className="bg-muted p-4 rounded-lg border border-accent">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">Lưu ý:</span> Khóa học sẽ được admin duyệt trước khi công khai
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Link href="/courses" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    Hủy
                  </Button>
                </Link>
                <Button type="submit" className="flex-1 bg-primary hover:bg-secondary text-primary-foreground">
                  Gửi duyệt
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
