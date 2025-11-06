"use client"

import { useLanguage, useTranslation } from "@/contexts/language-context"
import { useState } from "react"

export default function GeneralSettings() {
  const { language, setLanguage } = useLanguage()
  const { t } = useTranslation()
  const [showLanguageModal, setShowLanguageModal] = useState(false)

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#24267A] mb-8">{t("generalSettings")}</h2>

      <div className="space-y-8">
        {/* Language */}
        <div>
          <label className="block text-sm font-medium text-[#24267A] mb-3">{t("language")}</label>
          <button
            onClick={() => setShowLanguageModal(!showLanguageModal)}
            className="w-full p-4 border border-border rounded-lg text-left text-foreground hover:bg-[#F5F5F5] transition flex items-center justify-between relative"
          >
            <span>{language === "en" ? t("english") : t("hausa")}</span>
            <span className="text-[#7A74AB]">›</span>

            {showLanguageModal && (
              <div className="absolute left-0 top-full mt-2 w-full bg-white border border-border rounded-lg shadow-lg py-2 z-50">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setLanguage("en")
                    setShowLanguageModal(false)
                  }}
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
                  onClick={(e) => {
                    e.stopPropagation()
                    setLanguage("ha")
                    setShowLanguageModal(false)
                  }}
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
          </button>
        </div>

        {/* Timezone */}
        <div>
          <label className="block text-sm font-medium text-[#24267A] mb-3">{t("timezone")}</label>
          <button className="w-full p-4 border border-border rounded-lg text-left text-foreground hover:bg-[#F5F5F5] transition flex items-center justify-between">
            <span>Africa/Lagos (WAT)</span>
            <span className="text-[#7A74AB]">›</span>
          </button>
        </div>
      </div>
    </div>
  )
}
