"use client"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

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

interface Lesson {
  id: string
  title: string
  duration: string
  type: "video" | "document" | "quiz"
}

// Mock data
const mockCourses: Record<string, Course> = {
  "1": {
    id: "1",
    title: "Lập trình React cơ bản",
    description:
      "Khóa học toàn diện về React, từ những khái niệm cơ bản đến các kỹ thuật nâng cao. Bạn sẽ học cách xây dựng các ứng dụng web hiện đại, quản lý state, làm việc với API, và triển khai ứng dụng. Khóa học bao gồm các dự án thực tế giúp bạn áp dụng kiến thức vào công việc.",
    price: 299000,
    status: "approved",
    createdAt: "2024-01-15",
    studentCount: 45,
    lessonCount: 12,
  },
  "2": {
    id: "2",
    title: "JavaScript ES6+",
    description:
      "Khám phá các tính năng mới của JavaScript ES6 và các phiên bản sau. Học về arrow functions, destructuring, async/await, và nhiều hơn nữa.",
    price: 199000,
    status: "pending",
    createdAt: "2024-01-20",
    studentCount: 28,
    lessonCount: 8,
  },
}

const mockLessons: Record<string, Lesson[]> = {
  "1": [
    { id: "1", title: "Giới thiệu React", duration: "15 phút", type: "video" },
    { id: "2", title: "JSX và Components", duration: "25 phút", type: "video" },
    { id: "3", title: "Props và State", duration: "30 phút", type: "video" },
    { id: "4", title: "Hooks cơ bản", duration: "35 phút", type: "video" },
    { id: "5", title: "Bài tập thực hành", duration: "45 phút", type: "quiz" },
  ],
  "2": [
    { id: "1", title: "ES6 Basics", duration: "20 phút", type: "video" },
    { id: "2", title: "Arrow Functions", duration: "15 phút", type: "video" },
  ],
}

const statusConfig = {
  pending: { label: "Chờ duyệt", color: "bg-yellow-100 text-yellow-800" },
  approved: { label: "Đã duyệt", color: "bg-green-100 text-green-800" },
  rejected: { label: "Từ chối", color: "bg-red-100 text-red-800" },
}

const lessonTypeConfig = {
  video: { label: "Video", icon: "🎥" },
  document: { label: "Tài liệu", icon: "📄" },
  quiz: { label: "Bài kiểm tra", icon: "✓" },
}

export default function CourseDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const courseId = params.id as string

  const course = mockCourses[courseId]
  const lessons = mockLessons[courseId] || []

  if (!course) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Khóa học không tìm thấy</p>
          <Link href="/courses">
            <Button className="bg-primary hover:bg-secondary">Quay lại danh sách</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleCloseCourse = () => {
    if (confirm("Bạn có chắc chắn muốn đóng khóa học này?")) {
      console.log("Course closed:", courseId)
      router.push("/courses")
    }
  }

  return (
    <div className="p-8 bg-background min-h-screen">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold text-foreground">{course.title}</h1>
          <Badge className={statusConfig[course.status].color}>{statusConfig[course.status].label}</Badge>
        </div>
        <p className="text-muted-foreground">Xem chi tiết và quản lý khóa học của bạn</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Description Card */}
          <Card className="border-border shadow-sm">
            <CardHeader className="bg-muted pb-4">
              <CardTitle className="text-lg">Mô tả khóa học</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-foreground leading-relaxed">{course.description}</p>
            </CardContent>
          </Card>

          {/* Lessons List Card */}
          <Card className="border-border shadow-sm">
            <CardHeader className="bg-muted pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Danh sách bài học</CardTitle>
                <Badge variant="outline" className="bg-white">
                  {lessons.length} bài
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="divide-y divide-border">
                {lessons.length > 0 ? (
                  lessons.map((lesson, index) => (
                    <div key={lesson.id} className="py-4 px-4 hover:bg-muted/50 transition-colors first:pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent flex items-center justify-center text-sm font-semibold text-primary">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground">{lesson.title}</h3>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                            <Badge variant="secondary" className="text-xs">
                              {lessonTypeConfig[lesson.type].label}
                            </Badge>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="flex-shrink-0">
                          👁️
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-muted-foreground">Chưa có bài học nào</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Summary Cards */}
        <div className="space-y-6">
          {/* Price Card - Orange */}
          <Card className="border-border shadow-sm bg-gradient-to-br from-orange-50 to-orange-100">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-2">Giá khóa học</p>
              <p className="text-3xl font-bold text-primary">
                {course.price === 0 ? "Miễn phí" : `${course.price.toLocaleString()}đ`}
              </p>
            </CardContent>
          </Card>

          {/* Students Card - Blue */}
          <Card className="border-border shadow-sm bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-lg">👥</div>
                <div>
                  <p className="text-sm text-muted-foreground">Học viên</p>
                  <p className="text-2xl font-bold text-primary">{course.studentCount}</p>
                </div>
              </div>
              <Link href={`/courses/${courseId}/students`}>
                <Button variant="outline" className="w-full bg-white hover:bg-gray-50 text-sm">
                  Xem danh sách
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Course Info Card */}
          <Card className="border-border shadow-sm">
            <CardHeader className="bg-muted pb-4">
              <CardTitle className="text-sm">Thông tin khóa học</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Ngày tạo</p>
                <p className="font-medium text-foreground">{course.createdAt}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Trạng thái</p>
                <Badge className={statusConfig[course.status].color}>{statusConfig[course.status].label}</Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Mã khóa học</p>
                <p className="font-mono text-sm text-foreground">{course.id}</p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-2">
            <Link href={`/courses/${courseId}/edit`} className="block">
              <Button className="w-full bg-primary hover:bg-secondary text-primary-foreground">✏️ Chỉnh sửa</Button>
            </Link>
            <Button onClick={handleCloseCourse} className="w-full bg-red-500 hover:bg-red-600 text-white">
              🔒 Đóng khóa học
            </Button>
            <Link href="/courses" className="block">
              <Button variant="outline" className="w-full bg-transparent">
                ← Quay lại danh sách
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
