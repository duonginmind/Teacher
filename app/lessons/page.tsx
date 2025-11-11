"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Plus, FileText, Video } from "lucide-react"

interface Lesson {
  id: string
  title: string
  description: string
  type: "video" | "document" | "both"
  courseId: string
}

const mockLessons: Lesson[] = [
  { id: "1", title: "Giới thiệu React", description: "Tìm hiểu cơ bản về React", type: "video", courseId: "1" },
  {
    id: "2",
    title: "JSX và Components",
    description: "Học về JSX và cách tạo components",
    type: "both",
    courseId: "1",
  },
  { id: "3", title: "State và Props", description: "Quản lý state và truyền props", type: "document", courseId: "1" },
]

export default function LessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>(mockLessons)
  const [newLesson, setNewLesson] = useState({ title: "", description: "", type: "video" as const })
  const [selectedCourse, setSelectedCourse] = useState("1")

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault()
    if (newLesson.title.trim()) {
      setLessons([
        ...lessons,
        {
          id: Date.now().toString(),
          ...newLesson,
          courseId: selectedCourse,
        },
      ])
      setNewLesson({ title: "", description: "", type: "video" })
    }
  }

  const handleDeleteLesson = (id: string) => {
    setLessons(lessons.filter((l) => l.id !== id))
  }

  const typeConfig = {
    video: { label: "Video", icon: Video, color: "bg-blue-100 text-blue-800" },
    document: { label: "Tài liệu", icon: FileText, color: "bg-green-100 text-green-800" },
    both: { label: "Cả hai", icon: Plus, color: "bg-purple-100 text-purple-800" },
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Bài học</h1>
        <p className="text-muted-foreground mt-2">Quản lý bài học của khóa học</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Lessons List */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader className="bg-muted">
              <CardTitle>Danh sách bài học</CardTitle>
              <CardDescription>Các bài học đã tạo</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                {lessons.map((lesson) => {
                  const TypeIcon = typeConfig[lesson.type].icon
                  return (
                    <div
                      key={lesson.id}
                      className="flex items-start justify-between p-4 border border-border rounded-lg hover:bg-muted transition-colors"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{lesson.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{lesson.description}</p>
                        <div className="mt-2">
                          <Badge className={typeConfig[lesson.type].color}>
                            <TypeIcon size={14} className="mr-1" />
                            {typeConfig[lesson.type].label}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button variant="ghost" size="icon">
                          <Edit size={18} className="text-accent" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteLesson(lesson.id)}>
                          <Trash2 size={18} className="text-red-500" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
              {lessons.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">Chưa có bài học nào</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Add Lesson Form */}
        <div>
          <Card className="border-border sticky top-8">
            <CardHeader className="bg-muted">
              <CardTitle>Thêm bài học mới</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleAddLesson} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Tên bài học</label>
                  <Input
                    value={newLesson.title}
                    onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
                    placeholder="Nhập tên bài học"
                    className="border-border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Mô tả</label>
                  <Textarea
                    value={newLesson.description}
                    onChange={(e) => setNewLesson({ ...newLesson, description: e.target.value })}
                    placeholder="Mô tả bài học"
                    rows={3}
                    className="border-border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Loại tài nguyên</label>
                  <select
                    value={newLesson.type}
                    onChange={(e) => setNewLesson({ ...newLesson, type: e.target.value as any })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option value="video">Video</option>
                    <option value="document">Tài liệu</option>
                    <option value="both">Cả hai</option>
                  </select>
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-secondary text-primary-foreground">
                  Lưu bài học
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
