"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users } from "lucide-react"

export default function StudentsPage() {
  return (
    <div className="p-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Học viên</h1>
        <p className="text-muted-foreground mt-2">Xem tất cả học viên của bạn</p>
      </div>

      <Card className="mt-8 border-border">
        <CardContent className="pt-12 pb-12 text-center">
          <Users size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Chọn một khóa học để xem danh sách học viên</p>
          <Button className="mt-4 bg-primary hover:bg-secondary text-primary-foreground">Quay lại khóa học</Button>
        </CardContent>
      </Card>
    </div>
  )
}
