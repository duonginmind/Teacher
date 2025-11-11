"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Edit, Users, BookOpen, Plus, Trash2 } from "lucide-react"

interface Course {
  id: string
  title: string
  description: string
  price: number
  status: "pending" | "approved" | "rejected"
  createdAt: string
  studentCount: number
  lessonCount: number
}

const mockCourses: Course[] = [
  {
    id: "1",
    title: "Lập trình React cơ bản",
    description: "Học React từ cơ bản đến nâng cao với các ví dụ thực tế",
    price: 299000,
    status: "approved",
    createdAt: "2024-01-15",
    studentCount: 45,
    lessonCount: 12,
  },
  {
    id: "2",
    title: "JavaScript ES6+",
    description: "Khám phá các tính năng mới của JavaScript",
    price: 199000,
    status: "pending",
    createdAt: "2024-01-20",
    studentCount: 28,
    lessonCount: 8,
  },
  {
    id: "3",
    title: "Web Design với Tailwind CSS",
    description: "Thiết kế web hiện đại với Tailwind CSS",
    price: 0,
    status: "approved",
    createdAt: "2024-01-10",
    studentCount: 62,
    lessonCount: 15,
  },
]

const statusConfig = {
  pending: { label: "Chờ duyệt", color: "bg-yellow-100 text-yellow-800" },
  approved: { label: "Đã duyệt", color: "bg-green-100 text-green-800" },
  rejected: { label: "Từ chối", color: "bg-red-100 text-red-800" },
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>(mockCourses)

  const handleDelete = (id: string) => {
    setCourses(courses.filter((c) => c.id !== id))
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Khóa học của tôi</h1>
          <p className="text-muted-foreground mt-2">Quản lý tất cả khóa học của bạn</p>
        </div>
        <Link href="/courses/new">
          <Button className="bg-primary hover:bg-secondary text-primary-foreground gap-2">
            <Plus size={20} />
            Tạo khóa học mới
          </Button>
        </Link>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow border-border">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1">
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription className="mt-1">{course.description}</CardDescription>
                </div>
                <Badge className={statusConfig[course.status].color}>{statusConfig[course.status].label}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Course Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-accent" />
                  <span>{course.studentCount} học viên</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={16} className="text-accent" />
                  <span>{course.lessonCount} bài học</span>
                </div>
              </div>

              {/* Price and Date */}
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-primary">
                  {course.price === 0 ? "Miễn phí" : `${course.price.toLocaleString()}đ`}
                </span>
                <span className="text-muted-foreground">{course.createdAt}</span>
              </div>

              {/* Actions */}
              <div className="flex gap-1 pt-2">
                <Link href={`/courses/${course.id}/edit`} className="flex-1 min-w-0">
                  <Button variant="outline" size="sm" className="w-full h-8 text-xs gap-1 px-2 bg-transparent">
                    <Edit size={14} />
                    <span className="hidden sm:inline">Chỉnh sửa</span>
                  </Button>
                </Link>
                <Link href={`/courses/${course.id}/lessons`} className="flex-1 min-w-0">
                  <Button variant="outline" size="sm" className="w-full h-8 text-xs gap-1 px-2 bg-transparent">
                    <BookOpen size={14} />
                    <span className="hidden sm:inline">Bài học</span>
                  </Button>
                </Link>
                <Link href={`/courses/${course.id}/students`} className="flex-1 min-w-0">
                  <Button variant="outline" size="sm" className="w-full h-8 text-xs gap-1 px-2 bg-transparent">
                    <Users size={14} />
                    <span className="hidden sm:inline">Học viên</span>
                  </Button>
                </Link>
                <button
                  onClick={() => handleDelete(course.id)}
                  className="p-1 hover:bg-red-50 rounded-md transition-colors h-8 w-8 flex-shrink-0 flex items-center justify-center"
                >
                  <Trash2 size={14} className="text-red-500" />
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {courses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Bạn chưa có khóa học nào</p>
          <Link href="/courses/new">
            <Button className="mt-4 bg-primary hover:bg-secondary">Tạo khóa học đầu tiên</Button>
          </Link>
        </div>
      )}
    </div>
  )
}
