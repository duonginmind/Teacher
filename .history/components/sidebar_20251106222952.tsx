"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, BookOpen, User, LogOut } from "lucide-react"

export default function Sidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname.startsWith(path)

  const menuItems = [
    { href: "/", label: "Bảng điều khiển", icon: LayoutDashboard },
    { href: "/courses", label: "Khóa học của tôi", icon: BookOpen },
    { href: "/profile", label: "Hồ sơ", icon: User },
  ]

  return (
    <aside className="w-64 bg-gradient-to-b from-white to-[#A8D8E8] border-r border-border shadow-sm flex flex-col h-screen relative">
      {/* Logo/Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#3674B5] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">E</span>
          </div>
          <h1 className="text-2xl font-bold text-[#3674B5]">EduHub</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-4 py-6 space-y-2 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                active
                  ? "bg-blue-50 text-[#3674B5] font-medium"
                  : "text-gray-700 hover:bg-[#E2F0F7]"
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-gray-700 hover:bg-[#E2F0F7] transition-colors">
          <LogOut size={20} />
          <span>Đăng xuất</span>
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">© 2025 EduHub</p>
      </div>
    </aside>
  )
}
