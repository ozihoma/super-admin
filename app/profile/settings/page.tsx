"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import GeneralSettings from "./general-settings"
import SecuritySettings from "./security-settings"
import NotificationsSettings from "./notifications-settings"
import ActiveSessionsSettings from "./active-sessions-settings"
import { User, Shield, Bell, Smartphone, ChevronRight } from "lucide-react"
import { useTranslation } from "@/contexts/language-context"

export default function SettingsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState("general")
  const { t } = useTranslation()

  useEffect(() => {
    const tab = searchParams.get("tab")
    if (tab) {
      setActiveTab(tab)
    }
  }, [searchParams])

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    router.push(`/profile/settings?tab=${tab}`)
  }

  const tabs = [
    { id: "general", label: t("generalSettings"), icon: User },
    { id: "security", label: t("security"), icon: Shield },
    { id: "notifications", label: t("notifications"), icon: Bell },
    { id: "sessions", label: t("activeSessions"), icon: Smartphone },
  ]

  return (
    <div className="p-6 md:p-8">
      {/* Back Button */}
      <button
        onClick={() => router.push("/profile")}
        className="text-[#24267A] hover:opacity-80 transition flex items-center gap-2 mb-8"
      >
        ← {t("backToProfile")}
      </button>

      <h1 className="text-2xl font-bold text-[#24267A] mb-6">{t("accountSettings")}</h1>

      <div className="max-w-4xl">
        {/* Settings Menu */}
        <div className="bg-white rounded-lg border border-border mb-8 overflow-hidden">
          {tabs.map((tab) => {
            const IconComponent = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`w-full text-left px-6 py-4 flex items-center justify-between border-b border-border last:border-b-0 transition ${
                  activeTab === tab.id ? "bg-[#f0f1ff] text-[#24267A]" : "hover:bg-muted text-[#24267A]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#7A74AB]" />
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg border border-border p-8">
          {activeTab === "general" && <GeneralSettings />}
          {activeTab === "security" && <SecuritySettings />}
          {activeTab === "notifications" && <NotificationsSettings />}
          {activeTab === "sessions" && <ActiveSessionsSettings />}
        </div>
      </div>
    </div>
  )
}
