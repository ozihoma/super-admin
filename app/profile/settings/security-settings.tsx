"use client"

import { useState } from "react"
import { Eye, EyeOff, Smartphone, Key, Lock } from "lucide-react"
import { useTranslation } from "@/contexts/language-context"

export default function SecuritySettings() {
  const { t } = useTranslation()
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#24267A] mb-8">{t("securitySettings")}</h2>

      {/* Change Password Section */}
      <div className="mb-12">
        <h3 className="text-lg font-bold text-[#24267A] mb-6">{t("changePassword")}</h3>

        <div className="space-y-6">
          {/* Current Password */}
          <div>
            <label className="block text-sm font-medium text-[#24267A] mb-2">{t("currentPassword")}</label>
            <div className="relative">
              <input
                type={showPasswords.current ? "text" : "password"}
                defaultValue="••••••"
                className="w-full p-4 border border-border rounded-lg text-foreground bg-white"
              />
              <button
                onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#7A74AB]"
              >
                {showPasswords.current ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-[#24267A] mb-2">{t("newPassword")}</label>
            <div className="relative">
              <input
                type={showPasswords.new ? "text" : "password"}
                defaultValue="••••••"
                className="w-full p-4 border border-border rounded-lg text-foreground bg-white"
              />
              <button
                onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#7A74AB]"
              >
                {showPasswords.new ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p className="text-xs text-[#7A74AB] mt-2">{t("passwordRequirements")}</p>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-[#24267A] mb-2">{t("confirmPassword")}</label>
            <div className="relative">
              <input
                type={showPasswords.confirm ? "text" : "password"}
                className="w-full p-4 border border-border rounded-lg text-foreground bg-white"
              />
              <button
                onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#7A74AB]"
              >
                {showPasswords.confirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="bg-[#24267A] hover:opacity-90 text-[#ffd987] px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition">
              <Lock size={18} />
              {t("updatePassword")}
            </button>
          </div>
        </div>
      </div>

      {/* Two-Factor Authentication */}
      <div>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-[#24267A]">{t("twoFactorAuth")}</h3>
            <p className="text-[#7A74AB] text-sm mt-1">{t("twoFactorAuthDesc")}</p>
          </div>
          <span className="text-green-600 font-medium text-sm">{t("enabled")}</span>
        </div>

        <div className="space-y-6">
          {/* SMS Authentication */}
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#f0f1ff] rounded-lg flex items-center justify-center">
                <Smartphone size={20} className="text-[#24267A]" />
              </div>
              <div>
                <p className="font-medium text-[#24267A]">{t("smsAuthentication")}</p>
                <p className="text-xs text-[#7A74AB]">{t("smsAuthDesc")}</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#ffd987]"></div>
            </label>
          </div>

          {/* Authenticator App */}
          <div className="flex items-center justify-between p-4 bg-[#F5F5F5] rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#f0f1ff] rounded-lg flex items-center justify-center">
                <Key size={20} className="text-[#24267A]" />
              </div>
              <div>
                <p className="font-medium text-[#24267A]">{t("authenticatorApp")}</p>
                <p className="text-xs text-[#7A74AB]">{t("authenticatorAppDesc")}</p>
              </div>
            </div>
            <button className="text-[#24267A] font-medium hover:opacity-80 transition">{t("setup")}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
