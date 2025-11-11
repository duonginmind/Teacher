"use client"

import { Users, BookOpen, Award, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function Dashboard() {
  const stats = [
    {
      label: "Tổng người dùng",
      value: "5",
      icon: Users,
      bgColor: "bg-[#A1E3F9]",
      textColor: "text-[#3674B5]",
    },
    {
      label: "Sinh viên",
      value: "2",
      icon: BookOpen,
      bgColor: "bg-[#D1F8EF]",
      textColor: "text-[#3674B5]",
    },
    {
      label: "Giáo viên",
      value: "2",
      icon: Award,
      bgColor: "bg-[#578FCA]",
      textColor: "text-white",
    },
    {
      label: "Quản trị viên",
      value: "1",
      icon: Shield,
      bgColor: "bg-[#3674B5]",
      textColor: "text-white",
    },
  ]

  const users = [
    {
      id: 1,
      name: "Nguyễn Văn A",
      email: "nguyena@example.com",
      role: "Student",
      status: "Hoạt động",
    },
    {
      id: 2,
      name: "Trần Thị B",
      email: "tranb@example.com",
      role: "Teacher",
      status: "Hoạt động",
    },
    {
      id: 3,
      name: "Lê Văn C",
      email: "levanc@example.com",
      role: "Student",
      status: "Không hoạt động",
    },
    {
      id: 4,
      name: "Phạm Thị D",
      email: "phamd@example.com",
      role: "Admin",
      status: "Hoạt động",
    },
    {
      id: 5,
      name: "Hoàng Văn E",
      email: "hoange@example.com",
      role: "Teacher",
      status: "Hoạt động",
    },
  ]

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "Student":
        return "bg-blue-100 text-blue-700"
      case "Teacher":
        return "bg-blue-100 text-blue-700"
      case "Admin":
        return "bg-cyan-100 text-cyan-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    return status === "Hoạt động" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
  }

  return (
    <div className="p-8 space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Bảng điều khiển</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`${stat.bgColor} rounded-lg p-6 flex flex-col items-start`}>
              <p className={`text-sm font-medium ${stat.textColor} mb-4`}>{stat.label}</p>
              <p className={`text-4xl font-bold ${stat.textColor}`}>{stat.value}</p>
            </div>
          )
        })}
      </div>

      {/* Users Table Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Tất cả người dùng</h2>
            <p className="text-sm text-gray-600 mt-1">Danh sách tất cả người dùng trong hệ thống</p>
          </div>
          <Button className="bg-[#3674B5] hover:bg-[#2d5a8a] text-white">Thêm người dùng</Button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <Input placeholder="Tìm kiếm" className="max-w-xs" />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-gray-200">
                <TableHead className="text-gray-700 font-semibold">Tên người dùng</TableHead>
                <TableHead className="text-gray-700 font-semibold">Email người dùng</TableHead>
                <TableHead className="text-gray-700 font-semibold">Vai trò</TableHead>
                <TableHead className="text-gray-700 font-semibold">Trạng thái</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} className="border-b border-gray-100">
                  <TableCell className="text-gray-900">{user.name}</TableCell>
                  <TableCell className="text-gray-600">{user.email}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(
                        user.role,
                      )}`}
                    >
                      {user.role}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                        user.status,
                      )}`}
                    >
                      {user.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
