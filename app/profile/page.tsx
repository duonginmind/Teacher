"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface TeacherProfile {
  fullName: string
  email: string
  phone: string
  experience: string
  specialty: string
  subject: string
  homeroom: string
  certificates: string
  bio: string
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<TeacherProfile>({
    fullName: "Nguyễn Văn A",
    email: "teacher@example.com",
    phone: "+84 912 345 678",
    experience: "5",
    specialty: "Lập trình web",
    subject: "Công nghệ thông tin",
    homeroom: "12A1",
    certificates: "Chứng chỉ AWS, Google Associate",
    bio: "Giáo viên giàu kinh nghiệm trong lĩnh vực công nghệ thông tin",
  })

  const handleChange = (field: keyof TeacherProfile, value: string) => {
    setProfile({ ...profile, [field]: value })
  }

  const handleSave = () => {
    console.log("Profile saved:", profile)
    alert("Hồ sơ đã được cập nhật thành công!")
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Hồ sơ giáo viên</h1>
        <p className="text-muted-foreground mt-2">Quản lý thông tin cá nhân của bạn</p>
      </div>

      {/* Profile Form */}
      <Card className="border-border">
        <CardContent className="pt-8">
          <form className="space-y-6">
            {/* Row 1: Full Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Họ và tên</label>
                <Input
                  value={profile.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  className="border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="border-border"
                />
              </div>
            </div>

            {/* Row 2: Phone and Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Số điện thoại</label>
                <Input
                  value={profile.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Số năm kinh nghiệm</label>
                <Input
                  type="number"
                  value={profile.experience}
                  onChange={(e) => handleChange("experience", e.target.value)}
                  className="border-border"
                />
              </div>
            </div>

            {/* Row 3: Specialty and Subject */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Chuyên ngành</label>
                <Input
                  value={profile.specialty}
                  onChange={(e) => handleChange("specialty", e.target.value)}
                  className="border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Môn dạy</label>
                <Input
                  value={profile.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  className="border-border"
                />
              </div>
            </div>

            {/* Row 4: Homeroom and Certificates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Lớp chủ nhiệm</label>
                <Input
                  value={profile.homeroom}
                  onChange={(e) => handleChange("homeroom", e.target.value)}
                  className="border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Chứng chỉ liên quan</label>
                <Input
                  value={profile.certificates}
                  onChange={(e) => handleChange("certificates", e.target.value)}
                  className="border-border"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Tiểu sử</label>
              <Textarea
                value={profile.bio}
                onChange={(e) => handleChange("bio", e.target.value)}
                className="border-border"
                rows={4}
              />
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button
                type="button"
                onClick={handleSave}
                className="bg-primary hover:bg-secondary text-primary-foreground px-8"
              >
                Lưu thay đổi
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
