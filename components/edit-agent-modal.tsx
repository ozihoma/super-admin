"use client"

import { useState } from "react"
import { X, Edit2 } from "lucide-react"

interface EditAgentModalProps {
  isOpen: boolean
  onClose: () => void
  agentData: {
    name: string
    code: string
    phone: string
    email: string
    location: string
    accountType: string
    address: string
    status: string
  }
}

export default function EditAgentModal({ isOpen, onClose, agentData }: EditAgentModalProps) {
  const [formData, setFormData] = useState(agentData)

  if (!isOpen) return null

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-border sticky top-0 bg-white">
          <h2 className="text-2xl font-bold text-[#24267A]">Edit Agent Details</h2>
          <button onClick={onClose} className="text-[#24267A] hover:bg-muted p-2 rounded transition" aria-label="Close">
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Row 1: Full Name & Agent Code */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[#24267A] mb-3">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#24267A] text-[#24267A]"
                placeholder="Enter full name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#24267A] mb-3">Agent code</label>
              <input
                type="text"
                value={formData.code}
                disabled
                className="w-full px-4 py-3 border border-border rounded-lg bg-muted text-[#24267A] cursor-not-allowed"
              />
            </div>
          </div>

          {/* Row 2: Phone & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[#24267A] mb-3">Phone number</label>
              <div className="relative">
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#24267A] text-[#24267A]"
                  placeholder="Enter phone number"
                />
                <Edit2
                  size={18}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A74AB] pointer-events-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#24267A] mb-3">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#24267A] text-[#24267A]"
                  placeholder="Enter email address"
                />
                <Edit2
                  size={18}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A74AB] pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* Row 3: Location & Account Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[#24267A] mb-3">Location</label>
              <select
                value={formData.location}
                onChange={(e) => handleChange("location", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#24267A] text-[#24267A] appearance-none bg-white"
              >
                <option>{formData.location}</option>
                <option>Lagos</option>
                <option>Abuja</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#24267A] mb-3">Account Type</label>
              <select
                value={formData.accountType}
                onChange={(e) => handleChange("accountType", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#24267A] text-[#24267A] appearance-none bg-white"
              >
                <option>{formData.accountType}</option>
                <option>Business</option>
              </select>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-[#24267A] mb-3">Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#24267A] text-[#24267A]"
              placeholder="Enter address"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-[#24267A] mb-3">Status</label>
            <select
              value={formData.status}
              onChange={(e) => handleChange("status", e.target.value)}
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#24267A] text-[#24267A] appearance-none bg-white"
            >
              <option>Active</option>
              <option>Suspended</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-4 p-6 md:p-8 border-t border-border bg-muted/50 sticky bottom-0">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-border rounded-lg font-semibold text-[#24267A] hover:bg-muted transition"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-[#24267A] text-[#FFA726] rounded-lg font-semibold hover:bg-[#1a1a5a] transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
