"use client"
import { useRouter } from "next/navigation"
import type React from "react"

import { useState, useRef } from "react"
import { Settings, Check, Phone, Mail, Send, Shield, MapPin, Camera } from "lucide-react"
import { useTranslation } from "@/contexts/language-context"

export default function ProfilePage() {
  const router = useRouter()
  const { t } = useTranslation()
  const [profileImage, setProfileImage] = useState("/profile-admin.png")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCameraClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="p-6 md:p-8">
      {/* Profile Header Section */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-[#24267A]">{t("profile")}</h2>
        <button
          onClick={() => router.push("/profile/settings")}
          className="flex items-center gap-2 text-[#24267A] hover:opacity-80 transition bg-white border border-border px-4 py-2 rounded-lg"
        >
          <Settings size={20} />
          {t("accountSetting")}
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl">
        <div className="bg-white rounded-lg p-8 border border-border">
          {/* Admin Info */}
          <div className="flex items-start gap-6 mb-12">
            <div className="relative">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleProfileImageChange}
                className="hidden"
              />
              <img
                src={profileImage || "/placeholder.svg"}
                alt="Jide Michael"
                className="w-24 h-24 rounded-full object-cover"
              />
              <button
                onClick={handleCameraClick}
                className="absolute bottom-0 right-0 bg-[#24267A] rounded-full p-2 hover:bg-[#1a1a5a] transition shadow-lg"
              >
                <Camera size={20} className="text-white" />
              </button>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#24267A]">Jide Michael</h3>
              <p className="text-[#7A74AB] font-medium">{t("superAdministrator")}</p>
              <p className="text-[#7A74AB] text-sm mt-1">{t("memberSince")} January 2023</p>
            </div>
          </div>

          {/* Profile Information */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-[#24267A] mb-6">{t("profileInformation")}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="flex gap-4">
                <Phone size={20} className="text-[#24267A] mt-1" />
                <div>
                  <p className="text-sm text-[#7A74AB] font-medium">{t("phoneNumber")}</p>
                  <p className="text-[#24267A] font-semibold">+234 803 456 7890</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail size={20} className="text-[#24267A] mt-1" />
                <div>
                  <p className="text-sm text-[#7A74AB] font-medium">{t("emailAddress")}</p>
                  <p className="text-[#24267A] font-semibold">jide.michael@bankina.ng</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Send size={20} className="text-[#24267A] mt-1" />
                <div>
                  <p className="text-sm text-[#7A74AB] font-medium">{t("location")}</p>
                  <p className="text-[#24267A] font-semibold">Kano</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Shield size={20} className="text-[#24267A] mt-1" />
                <div>
                  <p className="text-sm text-[#7A74AB] font-medium">{t("role")}</p>
                  <p className="text-[#24267A] font-semibold">{t("superAdministrator")}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Shield size={20} className="text-[#24267A] mt-1" />
                <div>
                  <p className="text-sm text-[#7A74AB] font-medium">{t("department")}</p>
                  <p className="text-[#24267A] font-semibold">{t("operations")}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin size={20} className="text-[#24267A] mt-1" />
                <div>
                  <p className="text-sm text-[#7A74AB] font-medium">{t("address")}</p>
                  <p className="text-[#24267A] font-semibold">15 Independence Avenue, Kano State</p>
                </div>
              </div>
            </div>
          </div>

          {/* Access Permissions */}
          <div>
            <h3 className="text-lg font-bold text-[#24267A] mb-6">{t("accessPermissions")}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                t("agentManagement"),
                t("customerManagement"),
                t("transactionMonitoring"),
                t("reportGeneration"),
                t("systemSettings"),
                t("userManagement"),
              ].map((permission) => (
                <div key={permission} className="bg-[#f7fff0] rounded-lg p-4 flex items-center gap-3">
                  <Check size={20} className="text-green-600" />
                  <span className="text-[#24267A] font-medium">{permission}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
