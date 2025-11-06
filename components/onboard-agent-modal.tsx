"use client"

import type React from "react"

import { useState, useRef } from "react"
import { X, Check, Upload } from "lucide-react"
import { useTranslation } from "@/contexts/language-context"

interface OnboardModalProps {
  isOpen: boolean
  onClose: () => void
}

type AgentType = "individual" | "business" | null
type Step = "type" | "details" | "documents" | "review"

export default function OnboardAgentModal({ isOpen, onClose }: OnboardModalProps) {
  const { t } = useTranslation()
  const [currentStep, setCurrentStep] = useState<Step>("type")
  const [agentType, setAgentType] = useState<AgentType>(null)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
  })
  const [documents, setDocuments] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleNext = () => {
    if (currentStep === "type" && agentType) {
      setCurrentStep("details")
    } else if (
      currentStep === "details" &&
      formData.firstName &&
      formData.lastName &&
      formData.phoneNumber &&
      formData.email
    ) {
      setCurrentStep("documents")
    } else if (currentStep === "documents" && documents.length > 0) {
      setCurrentStep("review")
    }
  }

  const handleBack = () => {
    if (currentStep === "details") setCurrentStep("type")
    else if (currentStep === "documents") setCurrentStep("details")
    else if (currentStep === "review") setCurrentStep("documents")
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    if (name === "phoneNumber") {
      // Only allow numbers and + symbol
      const sanitized = value.replace(/[^0-9+]/g, "")
      setFormData((prev) => ({
        ...prev,
        [name]: sanitized,
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      setDocuments(Array.from(files))
    }
  }

  const handleChooseFile = () => {
    fileInputRef.current?.click()
  }

  if (!isOpen) return null

  const steps = [
    { id: "type", label: t("agentType"), number: 1 },
    { id: "details", label: t("agentDetails"), number: 2 },
    { id: "documents", label: t("documents"), number: 3 },
    { id: "review", label: t("review"), number: 4 },
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-[#24267A]">{t("onboardNewAgentTitle")}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X size={24} />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-8 border-b border-border">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                      currentStep === step.id
                        ? "bg-[#24267A]"
                        : ["type", "details", "documents"].includes(currentStep) &&
                            steps.findIndex((s) => s.id === currentStep) > index
                          ? "bg-green-500"
                          : "bg-gray-300"
                    }`}
                  >
                    {["type", "details", "documents"].includes(currentStep) &&
                    steps.findIndex((s) => s.id === currentStep) > index ? (
                      <Check size={20} />
                    ) : (
                      step.number
                    )}
                  </div>
                  <div>
                    <p
                      className={`text-sm font-semibold ${currentStep === step.id ? "text-[#24267A]" : "text-gray-500"}`}
                    >
                      {step.label}
                    </p>
                  </div>
                </div>
                {index < steps.length - 1 && <div className="flex-1 h-0.5 bg-gray-300 mx-2 md:mx-4 hidden md:block" />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Type Selection Step */}
          {currentStep === "type" && (
            <div>
              <h3 className="text-xl font-bold text-[#24267A] mb-6">{t("agentType")}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setAgentType("individual")}
                  className={`p-6 rounded-lg border-2 text-left transition ${
                    agentType === "individual" ? "border-[#24267A] bg-blue-50" : "border-border hover:border-gray-400"
                  }`}
                >
                  <p className="text-lg font-bold text-[#24267A]">{t("individual")}</p>
                  <p className="text-sm text-gray-600 mt-1">{t("singlePersonOperating")}</p>
                </button>
                <button
                  onClick={() => setAgentType("business")}
                  className={`p-6 rounded-lg border-2 text-left transition ${
                    agentType === "business" ? "border-[#24267A] bg-blue-50" : "border-border hover:border-gray-400"
                  }`}
                >
                  <p className="text-lg font-bold text-[#24267A]">{t("business")}</p>
                  <p className="text-sm text-gray-600 mt-1">{t("registeredEntity")}</p>
                </button>
              </div>
            </div>
          )}

          {/* Details Step */}
          {currentStep === "details" && (
            <div>
              <h3 className="text-xl font-bold text-[#24267A] mb-6">{t("agentDetails")}</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#24267A] mb-2">
                      {t("firstName")} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder={t("enterFirstName")}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A74AB]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#24267A] mb-2">
                      {t("lastName")} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder={t("enterLastName")}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A74AB]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#24267A] mb-2">
                      {t("phoneNumber")} <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2 min-w-0">
                      <div className="flex items-center gap-2 px-3 py-3 border border-border rounded-lg bg-gray-50 shrink-0">
                        <span className="text-lg">🇳🇬</span>
                        <span className="text-gray-600">+234</span>
                      </div>
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        placeholder={t("enterPhoneNumber")}
                        pattern="[0-9+]*"
                        inputMode="tel"
                        required
                        className="flex-1 min-w-0 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A74AB]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#24267A] mb-2">
                      {t("email")} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder={t("enterEmail")}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A74AB]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Documents Step */}
          {currentStep === "documents" && (
            <div>
              <h3 className="text-xl font-bold text-[#24267A] mb-6">{t("documents")}</h3>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
              <div
                className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const files = e.dataTransfer.files
                  if (files && files.length > 0) {
                    setDocuments(Array.from(files))
                  }
                }}
              >
                <div className="text-5xl mb-4 text-gray-400">
                  <Upload className="w-16 h-16 mx-auto" />
                </div>
                <p className="text-gray-700 font-semibold mb-4">{t("uploadDocuments")}</p>
                <p className="text-sm text-gray-500 mb-4">{t("dragAndDrop")}</p>
                <button
                  onClick={handleChooseFile}
                  type="button"
                  className="bg-[#7A74AB] text-white px-6 py-2 rounded-lg hover:bg-[#6a6490] transition font-medium"
                >
                  {t("chooseFile")}
                </button>
              </div>
              {documents.length > 0 && (
                <div className="mt-4">
                  <p className="text-green-600 text-center font-semibold mb-2">
                    ✓ {documents.length} {t("documentsUploaded")}
                  </p>
                  <div className="space-y-2">
                    {documents.map((file, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                        <span className="text-sm text-[#24267A] truncate">{file.name}</span>
                        <span className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Review Step */}
          {currentStep === "review" && (
            <div>
              <h3 className="text-xl font-bold text-[#24267A] mb-6">{t("review")}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium mb-1">{t("agentType")}</p>
                  <p className="text-sm font-bold text-[#24267A]">
                    {agentType === "individual" ? t("individual") : t("business")}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium mb-1">{t("firstName")}</p>
                  <p className="text-sm font-bold text-[#24267A]">{formData.firstName}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium mb-1">{t("lastName")}</p>
                  <p className="text-sm font-bold text-[#24267A]">{formData.lastName}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium mb-1">{t("email")}</p>
                  <p className="text-sm font-bold text-[#24267A]">{formData.email}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium mb-1">{t("requiredDocuments")}</p>
                  <p className="text-sm font-bold text-green-600">✓ {t("verified")}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium mb-1">{t("phoneNumber")}</p>
                  <p className="text-sm font-bold text-[#24267A]">{formData.phoneNumber}</p>
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <p className="text-green-700 font-semibold">{t("readyToCreate")}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-4 p-6 border-t border-border bg-gray-50">
          <button
            onClick={currentStep === "type" ? onClose : handleBack}
            className="px-6 py-2 border border-border rounded-lg font-semibold text-[#24267A] hover:bg-gray-100 transition flex-1 md:flex-none"
          >
            {currentStep === "type" ? t("cancel") : t("back")}
          </button>
          <button
            onClick={currentStep === "review" ? onClose : handleNext}
            disabled={
              (currentStep === "type" && !agentType) ||
              (currentStep === "details" &&
                (!formData.firstName || !formData.lastName || !formData.phoneNumber || !formData.email)) ||
              (currentStep === "documents" && documents.length === 0)
            }
            className="px-6 py-2 bg-[#24267A] text-white rounded-lg font-semibold hover:bg-[#1a1a5a] transition disabled:opacity-50 disabled:cursor-not-allowed flex-1 md:flex-none"
          >
            {currentStep === "review" ? t("create") : t("next")}
          </button>
        </div>
      </div>
    </div>
  )
}
