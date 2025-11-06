"use client"

import { Menu, Bell, ChevronDown } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { useLanguage, useTranslation } from "@/contexts/language-context"

interface HeaderProps {
  title: string
  onMenuClick: () => void
}

export default function Header({ title, onMenuClick }: HeaderProps) {
  const router = useRouter()
  const { language, setLanguage } = useLanguage()
  const { t } = useTranslation()
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowLanguageDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleProfileClick = () => {
    router.push("/profile")
  }

  const handleNotificationClick = () => {
    router.push("/notifications")
  }

  const handleLanguageSelect = (lang: "en" | "ha") => {
    setLanguage(lang)
    setShowLanguageDropdown(false)
  }

  return (
    <div className="bg-card border-b border-border px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-20 flex-shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 hover:bg-muted rounded transition-colors"
          aria-label="Toggle mobile menu"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-sm md:text-base font-medium text-[#24267A]">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={handleNotificationClick}
          className="relative text-muted-foreground hover:text-foreground transition"
        >
          <Bell size={20} />
          <span className="absolute -top-2 -right-2 bg-destructive text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            4
          </span>
        </button>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
            className="flex items-center gap-1 text-sm font-medium text-[#24267A] hover:opacity-80 transition"
          >
            <span>{language === "en" ? "Eng" : "Hau"}</span>
            <ChevronDown size={16} className="text-muted-foreground" />
          </button>

          {showLanguageDropdown && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-border rounded-lg shadow-lg py-2 z-50">
              <button
                onClick={() => handleLanguageSelect("en")}
                className="w-full px-4 py-2 text-left text-sm text-[#24267A] hover:bg-[#f0f1ff] transition flex items-center justify-between"
              >
                <span>{t("english")}</span>
                {language === "en" && (
                  <div className="w-4 h-4 rounded-full border-2 border-[#24267A] bg-[#24267A] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                )}
              </button>
              <button
                onClick={() => handleLanguageSelect("ha")}
                className="w-full px-4 py-2 text-left text-sm text-[#24267A] hover:bg-[#f0f1ff] transition flex items-center justify-between"
              >
                <span>{t("hausa")}</span>
                {language === "ha" && (
                  <div className="w-4 h-4 rounded-full border-2 border-[#24267A] bg-[#24267A] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                )}
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pl-4 border-l border-border">
          <button onClick={handleProfileClick} className="flex items-center gap-2 hover:opacity-80 transition">
            <img src="/profile-admin.png" alt="Profile" className="w-10 h-10 rounded-full object-cover" />
            <div className="text-sm hidden sm:block">
              <p className="font-semibold text-foreground">Jide Michael</p>
              <p className="text-xs text-muted-foreground">{t("superAdmin")}</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
