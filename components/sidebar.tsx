"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { X, LayoutDashboard, Users, UserCheck, ArrowRightLeft, Headphones, LogOut } from "lucide-react"
import { useTranslation } from "@/contexts/language-context"

const menuItems = [
  { icon: LayoutDashboard, labelKey: "dashboard", href: "/dashboard" },
  { icon: Users, labelKey: "agents", href: "/agents" },
  { icon: UserCheck, labelKey: "customers", href: "/customers" },
  { icon: ArrowRightLeft, labelKey: "transactions", href: "/transactions" },
  { icon: Headphones, labelKey: "support", href: "/support" },
]

interface SidebarProps {
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

export default function Sidebar({ mobileMenuOpen, setMobileMenuOpen }: SidebarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const pathname = usePathname()
  const { t } = useTranslation()

  const handleMenuItemClick = () => {
    if (window.innerWidth < 768) {
      setMobileMenuOpen(false)
    }
  }

  const isActive = (href: string) => {
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-48" : "w-20"
        } bg-[#24267A] text-primary-foreground transition-all duration-300 overflow-hidden flex flex-col border-r border-[#24267A]/30 fixed md:relative h-screen z-40 md:z-auto ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-4 border-b border-[#24267A]/30 flex items-center justify-between flex-shrink-0">
          {sidebarOpen ? (
            <>
              <div className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0">
                <img src="/img_sidebar_logo.png" alt="Fintech Logo" className="w-full h-full object-contain" />
              </div>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="w-10 h-10 hover:bg-white/5 rounded transition-colors flex-shrink-0 hidden md:flex items-center justify-center"
                aria-label="Toggle sidebar"
              >
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="8" y="8" width="24" height="24" rx="4" stroke="white" strokeWidth="1.5" opacity="0.7" />
                  <path
                    d="M24 16L18 20L24 24"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.7"
                  />
                  <line
                    x1="16"
                    y1="16"
                    x2="16"
                    y2="24"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </button>
            </>
          ) : (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-10 h-10 hover:bg-white/5 rounded transition-colors flex-shrink-0 hidden md:flex items-center justify-center mx-auto"
              aria-label="Toggle sidebar"
            >
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="8" width="24" height="24" rx="4" stroke="white" strokeWidth="1.5" opacity="0.7" />
                <path
                  d="M16 16L22 20L16 24"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.7"
                />
                <line
                  x1="24"
                  y1="16"
                  x2="24"
                  y2="24"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1 hover:bg-[#24267A]/40 rounded transition-colors flex-shrink-0 md:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              onClick={handleMenuItemClick}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(item.href)
                  ? "bg-[#24267A]/40 text-primary-foreground"
                  : "text-primary-foreground/70 hover:bg-[#24267A]/20 hover:text-primary-foreground"
              }`}
              aria-label={t(item.labelKey)}
            >
              <item.icon size={20} className="flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium">{t(item.labelKey)}</span>}
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="border-t border-[#24267A]/30 p-4">
          <Link
            href="/"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-primary-foreground/70 hover:bg-[#24267A]/20 hover:text-primary-foreground transition-colors"
            aria-label={t("logout")}
          >
            <LogOut size={20} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium">{t("logout")}</span>}
          </Link>
        </div>
      </aside>
    </>
  )
}
