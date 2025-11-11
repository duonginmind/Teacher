"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Edit, Trash2, Video, FileText, BookOpen } from "lucide-react"

interface Lesson {
  id: string
  title: string
  description: string
  type: "video" | "document"
}

const mockLessons: Record<string, Lesson[]> = {
  "1": [
    {
      id: "1",
      title: "Giới thiệu React",
      description: "Tìm hiểu cơ bản về React và các khái niệm chính",
      type: "video",
    },
    {
      id: "2",
      title: "JSX và Components",
      description: "Học về JSX và cách tạo components",
      type: "document",
    },
    { id: "3", title: "State và Props", description: "Quản lý state và truyền props", type: "video" },
  ],
  "2": [
    { id: "1", title: "ES6 Basics", description: "Giới thiệu ES6", type: "video" },
    { id: "2", title: "Arrow Functions", description: "Tìm hiểu arrow functions", type: "document" },
  ],
}

export default function CourseLessonsPage() {
  const params = useParams()
  const courseId = params.id as string
  const [lessons, setLessons] = useState<Lesson[]>(mockLessons[courseId] || [])

  const handleDelete = (id: string) => {
    setLessons(lessons.filter((l) => l.id !== id))
  }

  const typeConfig = {
    video: { label: "Video", icon: Video, color: "bg-blue-100 text-blue-800" },
    document: { label: "Tài liệu", icon: FileText, color: "bg-green-100 text-green-800" },
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-foreground">Xem chi tiết bài học</h1>
      </div>

      {/* Lessons List */}
      <div className="space-y-3">
        {lessons.map((lesson) => {
          const TypeIcon = typeConfig[lesson.type].icon
          return (
            <div
              key={lesson.id}
              className="flex items-center justify-between gap-3 p-4 border border-border rounded-lg hover:shadow-md transition-shadow bg-card"
            >
              {/* Lesson Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground truncate">{lesson.title}</h3>
                <p className="text-sm text-muted-foreground truncate">{lesson.description}</p>
              </div>

              {/* Type Badge */}
              <Badge className={`${typeConfig[lesson.type].color} flex-shrink-0`}>
                <TypeIcon size={12} className="mr-1" />
                {typeConfig[lesson.type].label}
              </Badge>

              {/* Actions */}
              <div className="flex gap-2 flex-shrink-0">
                <Link href={`/courses/${courseId}/lessons/${lesson.id}`}>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye size={16} />
                  </Button>
                </Link>
                <Link href={`/courses/${courseId}/lessons/${lesson.id}/edit`}>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit size={16} />
                  </Button>
                </Link>
                <button
                  onClick={() => handleDelete(lesson.id)}
                  className="p-1 hover:bg-red-50 rounded-md transition-colors h-8 w-8 flex items-center justify-center"
                >
                  <Trash2 size={16} className="text-red-500" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {lessons.length === 0 && (
        <div className="text-center py-12">
          <BookOpen size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Chưa có bài học nào</p>
          <Link href={`/courses/${courseId}/lessons/new`}>
            <Button className="mt-4 bg-primary hover:bg-secondary">Tạo bài học đầu tiên</Button>
          </Link>
        </div>
      )}
    </div>
  )
}
