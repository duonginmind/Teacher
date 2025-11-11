"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function NewLessonPage() {
  const params = useParams()
  const router = useRouter()
  const courseId = params.id as string

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "video" as "video" | "document",
  })

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSave = () => {
    if (!formData.title.trim()) {
      alert("Vui lòng nhập tên bài học")
      return
    }
    console.log("New lesson created:", formData)
    alert("Bài học mới đã được tạo thành công!")
    router.push(`/courses/${courseId}/lessons`)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Tạo bài học mới</h1>
        <p className="text-muted-foreground mt-2">Thêm bài học mới vào khóa học</p>
      </div>

      {/* Form */}
      <Card className="border-border">
        <CardContent className="pt-8">
          <form className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Tên bài học</label>
              <Input
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                placeholder="Nhập tên bài học"
                className="border-border"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Mô tả</label>
              <Textarea
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="Mô tả chi tiết bài học"
                className="border-border"
                rows={4}
              />
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Loại tài nguyên</label>
              <select
                value={formData.type}
                onChange={(e) => handleChange("type", e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
              >
                <option value="video">Video</option>
                <option value="document">Tài liệu</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 justify-end">
              <Link href={`/courses/${courseId}/lessons`}>
                <Button variant="outline" className="bg-transparent">
                  Hủy
                </Button>
              </Link>
              <Button
                type="button"
                onClick={handleSave}
                className="bg-primary hover:bg-secondary text-primary-foreground px-8"
              >
                Tạo bài học
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
