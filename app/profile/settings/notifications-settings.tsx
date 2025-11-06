"use client"

import { useState } from "react"
import { useTranslation } from "@/contexts/language-context"

export default function NotificationsSettings() {
  const { t } = useTranslation()
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    agentActivityAlerts: true,
    transactionAlerts: false,
    securityAlerts: true,
    systemUpdates: false,
    weeklyUpdates: true,
  })

  const togglePreference = (key: keyof typeof preferences) => {
    setPreferences({
      ...preferences,
      [key]: !preferences[key],
    })
  }

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
      <div
        className={`w-11 h-6 rounded-full peer transition ${checked ? "bg-[#FFC107]" : "bg-gray-300"} peer-focus:outline-none`}
      >
        <div
          className={`absolute top-0.5 left-[2px] bg-white rounded-full h-5 w-5 transition-transform ${checked ? "translate-x-5" : ""}`}
        ></div>
      </div>
    </label>
  )

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#24267A] mb-8">{t("notificationPreferences")}</h2>

      {/* Communication Channels */}
      <div className="mb-12">
        <h3 className="text-lg font-bold text-[#24267A] mb-6">{t("communicationChannels")}</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <span className="font-medium text-foreground">{t("emailNotifications")}</span>
            <Toggle checked={preferences.emailNotifications} onChange={() => togglePreference("emailNotifications")} />
          </div>
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <span className="font-medium text-foreground">{t("smsNotifications")}</span>
            <Toggle checked={preferences.smsNotifications} onChange={() => togglePreference("smsNotifications")} />
          </div>
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <span className="font-medium text-foreground">{t("pushNotifications")}</span>
            <Toggle checked={preferences.pushNotifications} onChange={() => togglePreference("pushNotifications")} />
          </div>
        </div>
      </div>

      {/* Alert Types */}
      <div className="mb-12">
        <h3 className="text-lg font-bold text-[#24267A] mb-6">{t("alertTypes")}</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <span className="font-medium text-foreground">{t("agentActivityAlerts")}</span>
            <Toggle
              checked={preferences.agentActivityAlerts}
              onChange={() => togglePreference("agentActivityAlerts")}
            />
          </div>
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <span className="font-medium text-foreground">{t("transactionAlerts")}</span>
            <Toggle checked={preferences.transactionAlerts} onChange={() => togglePreference("transactionAlerts")} />
          </div>
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <span className="font-medium text-foreground">{t("securityAlerts")}</span>
            <Toggle checked={preferences.securityAlerts} onChange={() => togglePreference("securityAlerts")} />
          </div>
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <span className="font-medium text-foreground">{t("systemUpdates")}</span>
            <Toggle checked={preferences.systemUpdates} onChange={() => togglePreference("systemUpdates")} />
          </div>
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <span className="font-medium text-foreground">{t("weeklyUpdates")}</span>
            <Toggle checked={preferences.weeklyUpdates} onChange={() => togglePreference("weeklyUpdates")} />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="bg-[#24267A] hover:opacity-90 text-[#ffd987] px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition">
          💾 {t("saveChanges")}
        </button>
      </div>
    </div>
  )
}
