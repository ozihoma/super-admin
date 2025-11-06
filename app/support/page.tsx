"use client"

import { useState } from "react"
import { AlertTriangle } from "lucide-react"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { useTranslation } from "@/contexts/language-context"

export default function SupportPage() {
  const { t } = useTranslation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col w-full md:w-auto">
        <Header title={t("supportTickets")} onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />

        {/* Content */}
        <div className="p-4 md:p-8 space-y-6 flex-1 overflow-auto">
          <h2 className="text-xl md:text-2xl font-semibold text-[#24267A]">{t("supportTickets")}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
              <p className="text-sm text-[#24267A] mb-2 font-normal">{t("openTickets")}</p>
              <p className="text-4xl font-semibold text-[#d4af37]">24</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
              <p className="text-sm text-[#24267A] mb-2 font-normal">{t("inProgress")}</p>
              <p className="text-4xl font-semibold text-[#3e84e6]">12</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
              <p className="text-sm text-[#24267A] mb-2 font-normal">{t("resolvedMTD")}</p>
              <p className="text-4xl font-semibold text-[#44941f]">234</p>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-12 flex flex-col items-center justify-center min-h-[400px]">
            <div className="mb-6">
              <AlertTriangle size={64} className="text-[#7A74AB]" strokeWidth={1.5} />
            </div>
            <p className="text-base text-gray-500">{t("supportComingSoon")}</p>
          </div>
        </div>
      </main>
    </div>
  )
}
