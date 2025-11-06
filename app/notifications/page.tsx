"use client"

import { ArrowLeft, AlertCircle, UserPlus, TrendingUp, FileText } from "lucide-react"
import { useRouter } from "next/navigation"
import { useTranslation } from "@/contexts/language-context"

export default function NotificationsPage() {
  const router = useRouter()
  const { t } = useTranslation()

  const notifications = [
    {
      id: 1,
      icon: AlertCircle,
      title: t("suspendedAgent"),
      description: t("suspendedAgentDesc"),
      time: `5 ${t("minutesAgo")}`,
      unread: true,
    },
    {
      id: 2,
      icon: UserPlus,
      title: t("newAgentRegistration"),
      description: t("newAgentRegistrationDesc"),
      time: `15 ${t("minutesAgo")}`,
      unread: true,
    },
    {
      id: 3,
      icon: TrendingUp,
      title: t("transactionMilestone"),
      description: t("transactionMilestoneDesc"),
      time: `1 ${t("hourAgo")}`,
      unread: true,
    },
    {
      id: 4,
      icon: AlertCircle,
      title: t("flaggedProfileReview"),
      description: t("flaggedProfileReviewDesc"),
      time: `1 ${t("hourAgo")}`,
      unread: false,
    },
    {
      id: 5,
      icon: FileText,
      title: t("monthlyReportReady"),
      description: t("monthlyReportReadyDesc"),
      time: `2 ${t("hoursAgo")}`,
      unread: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#24267A] hover:opacity-80 transition"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">{t("back")}</span>
        </button>
        <div className="flex items-center gap-4">
          <div className="relative">
            <button className="text-muted-foreground hover:text-foreground transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            <span className="absolute -top-2 -right-2 bg-destructive text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              4
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[#24267A]">Eng</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
          <div className="flex items-center gap-2 pl-4 border-l border-border">
            <img src="/profile-admin.png" alt="Profile" className="w-10 h-10 rounded-full object-cover" />
            <div className="text-sm hidden sm:block">
              <p className="font-semibold text-[#24267A]">Jide Michael</p>
              <p className="text-xs text-muted-foreground">{t("superAdmin")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto p-4 md:p-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#24267A] mb-2">{t("notificationsPage")}</h1>
            <p className="text-[#7A74AB]">3 {t("unreadNotifications")}</p>
          </div>
          <button className="text-[#24267A] font-medium hover:opacity-80 transition">{t("markAllAsRead")}</button>
        </div>

        <div className="space-y-4">
          {notifications.map((notification) => {
            const Icon = notification.icon
            return (
              <div
                key={notification.id}
                className="flex items-start gap-4 p-6 bg-white border border-border rounded-lg hover:shadow-sm transition"
              >
                <div className="w-12 h-12 bg-[#f0f1ff] rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon size={24} className="text-[#24267A]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#24267A] mb-1">{notification.title}</h3>
                  <p className="text-[#7A74AB] text-sm mb-2">{notification.description}</p>
                  <p className="text-[#7A74AB] text-xs">{notification.time}</p>
                </div>
                {notification.unread && <div className="w-3 h-3 bg-[#24267A] rounded-full flex-shrink-0 mt-1"></div>}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
