"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Save } from "lucide-react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    fullName: "Nguyễn Văn Giáo Viên",
    email: "teacher@example.com",
    phone: "+84 123 456 789",
    bio: "Giáo viên lập trình với 5 năm kinh nghiệm",
    bankAccount: "1234567890",
    bankName: "Vietcombank",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setSettings((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Settings saved:", settings)
  }

  return (
    <div className="p-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Cài đặt tài khoản</h1>
        <p className="text-muted-foreground mt-2">Quản lý thông tin cá nhân của bạn</p>
      </div>

      <div className="max-w-2xl mt-8">
        <Card className="border-border">
          <CardHeader className="bg-muted">
            <CardTitle>Thông tin cá nhân</CardTitle>
            <CardDescription>Cập nhật thông tin tài khoản của bạn</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Họ và tên</label>
                  <Input name="fullName" value={settings.fullName} onChange={handleChange} className="border-border" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    name="email"
                    type="email"
                    value={settings.email}
                    onChange={handleChange}
                    className="border-border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Số điện thoại</label>
                <Input name="phone" value={settings.phone} onChange={handleChange} className="border-border" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tiểu sử</label>
                <Textarea name="bio" value={settings.bio} onChange={handleChange} rows={4} className="border-border" />
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="font-semibold mb-4">Thông tin ngân hàng</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Tên ngân hàng</label>
                    <Input
                      name="bankName"
                      value={settings.bankName}
                      onChange={handleChange}
                      className="border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Số tài khoản</label>
                    <Input
                      name="bankAccount"
                      value={settings.bankAccount}
                      onChange={handleChange}
                      className="border-border"
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" className="bg-primary hover:bg-secondary text-primary-foreground gap-2">
                <Save size={20} />
                Lưu thay đổi
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
