"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft } from "lucide-react"

interface LessonDetail {
  id: string
  title: string
  description: string
  status: "draft" | "published"
  type: "video" | "document"
  file?: string
}

const mockLessons: Record<string, LessonDetail> = {
  "1": {
    id: "1",
    title: "Giới thiệu React",
    description: "Tìm hiểu cơ bản về React và các khái niệm chính",
    status: "published",
    type: "video",
    file: "react-intro.mp4",
  },
}

export default function LessonDetailPage() {
  const params = useParams()
  const router = useRouter()
  const courseId = params.id as string
  const lessonId = params.lessonId as string

  const [lesson, setLesson] = useState<LessonDetail>(
    mockLessons[lessonId] || {
      id: lessonId,
      title: "",
      description: "",
      status: "draft",
      type: "video",
    },
  )

  const handleChange = (field: keyof LessonDetail, value: string) => {
    setLesson({ ...lesson, [field]: value })
  }

  const handleSave = () => {
    console.log("Lesson saved:", lesson)
    alert("Bài học đã được cập nhật thành công!")
  }

  const handleBack = () => {
    router.back()
  }

  // 👉 thêm hàm điều hướng tới trang tạo bài tập
  const handleCreateAssignment = () => {
    router.push(`/baitap/new?lessonId=${lessonId}&courseId=${courseId}`)
  }

  return (
    <div className="p-8">
      {/* Header with back button */}
      <div className="mb-8 flex items-center gap-4">
        <button
          onClick={handleBack}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          title="Quay lại"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Chi tiết bài học
          </h1>
          <p className="text-muted-foreground mt-2">
            Chỉnh sửa thông tin bài học
          </p>
        </div>
      </div>

      {/* Main Form */}
      <Card className="border-border mb-8">
        <CardContent className="pt-8">
          <form className="space-y-6">
            {/* Lesson Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Tên bài học
              </label>
              <Input
                value={lesson.title}
                onChange={(e) => handleChange("title", e.target.value)}
                readOnly
                className="border-border bg-muted"
                disabled
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Mô tả
              </label>
              <Textarea
                value={lesson.description}
                onChange={(e) => handleChange("description", e.target.value)}
                className="border-border"
                rows={4}
              />
            </div>

            {/* Row: Status and Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Trạng thái
                </label>
                <select
                  value={lesson.status}
                  onChange={(e) => handleChange("status", e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="draft">Nháp</option>
                  <option value="published">Đã xuất bản</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Loại tài nguyên
                </label>
                <select
                  value={lesson.type}
                  onChange={(e) => handleChange("type", e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="video">Video</option>
                  <option value="document">Tài liệu</option>
                </select>
              </div>
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Upload file
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-muted transition-colors cursor-pointer">
                <input type="file" className="hidden" id="file-upload" />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <p className="text-muted-foreground">
                    Kéo file vào đây hoặc nhấp để chọn
                  </p>
                  {lesson.file && (
                    <p className="text-sm text-primary mt-2">
                      Tệp hiện tại: {lesson.file}
                    </p>
                  )}
                </label>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button
                type="button"
                onClick={handleSave}
                className="bg-primary hover:bg-secondary text-primary-foreground px-8"
              >
                Lưu bài học
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* 👉 Nút tạo bài tập mới */}
      <Button
        onClick={handleCreateAssignment}
        className="bg-secondary hover:bg-blue-600 text-white gap-2"
      >
        Tạo bài tập mới
      </Button>
    </div>
  )
}
