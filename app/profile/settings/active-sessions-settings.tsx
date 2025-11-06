"use client"

import { Monitor, Smartphone, Clock } from "lucide-react"
import { useTranslation } from "@/contexts/language-context"

export default function ActiveSessionsSettings() {
  const { t } = useTranslation()

  const sessions = [
    {
      id: 1,
      device: "Windows PC - Chrome",
      location: "Abuja, Nigeria",
      ip: "197.210.xxx.xxx",
      lastActive: "Last active 5 minutes ago",
      current: true,
      deviceType: "desktop",
    },
    {
      id: 2,
      device: "iPhone 14 Pro - Safari",
      location: "Kano, Nigeria",
      ip: "197.210.xxx.xxx",
      lastActive: "Last active 2 days ago",
      current: false,
      deviceType: "mobile",
    },
    {
      id: 3,
      device: "MacBook Pro - Chrome",
      location: "Kaduna, Nigeria",
      ip: "197.210.xxx.xxx",
      lastActive: "Last active 1 week ago",
      current: false,
      deviceType: "desktop",
    },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-[#24267A]">{t("activeSessionsTitle")}</h2>
          <p className="text-[#7A74AB] text-sm mt-1">{t("activeSessionsDesc")}</p>
        </div>
        <button className="text-red-600 font-medium hover:opacity-80 transition">{t("signOutAllDevices")}</button>
      </div>

      <div className="space-y-4">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="flex items-start justify-between p-6 bg-[#F5F5F5] rounded-lg border border-border"
          >
            <div className="flex items-start gap-4 flex-1">
              <div className="bg-[#f0f1ff] p-3 rounded-lg">
                {session.deviceType === "mobile" ? (
                  <Smartphone className="w-6 h-6 text-[#24267A]" />
                ) : (
                  <Monitor className="w-6 h-6 text-[#24267A]" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-[#24267A]">{session.device}</h3>
                  {session.current && (
                    <span className="text-xs font-medium text-[#24267A] bg-[#f7fff0] px-3 py-1 rounded">
                      {t("current")}
                    </span>
                  )}
                </div>
                <p className="text-[#24267A] text-sm mt-2">{session.location}</p>
                <p className="text-[#24267A] text-sm">IP: {session.ip}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3 text-[#7A74AB]" />
                  <p className="text-[#7A74AB] text-xs">
                    {t("lastActive")} {session.lastActive.replace("Last active ", "")}
                  </p>
                </div>
              </div>
            </div>
            {!session.current && (
              <button className="text-red-600 font-medium hover:opacity-80 transition whitespace-nowrap ml-4">
                {t("signOut")}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
