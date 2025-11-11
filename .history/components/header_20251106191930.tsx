"use client"

import { Globe, User, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
      <Button className="bg-[#3674B5] hover:bg-[#2d5a8a] text-white">Tạo mới</Button>

      {/* Right side elements */}
      <div className="flex items-center gap-6">
        {/* Language selector */}
        <Button variant="ghost" size="sm" className="flex items-center gap-2 text-gray-700 hover:bg-gray-100">
          <Globe size={18} />
          <span className="text-sm">English</span>
        </Button>

        {/* User profile dropdown */}
        <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">Demo User</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-10 h-10 bg-[#3674B5] rounded-full flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
            <ChevronDown size={18} className="text-gray-600" />
          </div>
        </div>
      </div>
    </header>
  )
}
