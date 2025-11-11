"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Download, Search, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface Student {
  id: string
  name: string
  email: string
  joinedDate: string
  status: "learning" | "completed"
}

const mockStudents: Student[] = [
  { id: "1", name: "Nguyễn Văn A", email: "nguyenvana@email.com", joinedDate: "2024-01-15", status: "learning" },
  { id: "2", name: "Trần Thị B", email: "tranthib@email.com", joinedDate: "2024-01-16", status: "completed" },
  { id: "3", name: "Lê Văn C", email: "levanc@email.com", joinedDate: "2024-01-17", status: "learning" },
  { id: "4", name: "Phạm Thị D", email: "phamthid@email.com", joinedDate: "2024-01-18", status: "learning" },
  { id: "5", name: "Hoàng Văn E", email: "hoangvane@email.com", joinedDate: "2024-01-19", status: "completed" },
]

export default function StudentsPage() {
  const params = useParams()
  const courseId = params.id
  const [students, setStudents] = useState<Student[]>(mockStudents)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "learning" | "completed">("all")

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || student.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleExport = () => {
    // Create CSV content
    const headers = ["Tên học viên", "Email", "Ngày tham gia", "Trạng thái"]
    const rows = filteredStudents.map((s) => [
      s.name,
      s.email,
      s.joinedDate,
      s.status === "learning" ? "Đang học" : "Hoàn thành",
    ])

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `students-${courseId}.csv`
    a.click()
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
          <h1 className="text-3xl font-bold text-foreground">Danh sách học viên</h1>
          <p className="text-muted-foreground mt-2">Quản lý học viên của khóa học</p>
        </div>
        <Button onClick={handleExport} variant="outline" className="gap-2 bg-transparent">
          <Download size={20} />
          Xuất CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="mb-6 border-border">
        <CardContent className="pt-6">
          <div className="flex gap-4 flex-col md:flex-row">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-3 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm theo tên hoặc email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-border"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="learning">Đang học</option>
              <option value="completed">Hoàn thành</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card className="border-border">
        <CardHeader className="bg-muted">
          <CardTitle>Học viên ({filteredStudents.length})</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold text-foreground">Tên học viên</th>
                  <th className="text-left py-4 px-4 font-semibold text-foreground">Email</th>
                  <th className="text-left py-4 px-4 font-semibold text-foreground">Ngày tham gia</th>
                  <th className="text-left py-4 px-4 font-semibold text-foreground">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-border hover:bg-muted transition-colors">
                    <td className="py-4 px-4">{student.name}</td>
                    <td className="py-4 px-4 text-muted-foreground">{student.email}</td>
                    <td className="py-4 px-4 text-muted-foreground">{student.joinedDate}</td>
                    <td className="py-4 px-4">
                      <Badge
                        className={
                          student.status === "learning" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"
                        }
                      >
                        {student.status === "learning" ? "Đang học" : "Hoàn thành"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredStudents.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">Không tìm thấy học viên nào</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
