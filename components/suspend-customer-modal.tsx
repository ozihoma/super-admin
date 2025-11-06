"use client"

import { useState } from "react"
import { X, AlertCircle } from "lucide-react"

interface SuspendCustomerModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SuspendCustomerModal({ isOpen, onClose }: SuspendCustomerModalProps) {
  const [formData, setFormData] = useState({
    reason: "",
    duration: "",
    notes: "",
  })

  if (!isOpen) return null

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-border sticky top-0 bg-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertCircle size={24} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-red-600">Suspend Account</h2>
          </div>
          <button onClick={onClose} className="text-[#24267A] hover:bg-muted p-2 rounded transition" aria-label="Close">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Warning Box */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-600 font-semibold">
              <span className="font-bold">Warning:</span> Suspending this account will prevent the customer from
              accessing their account and performing any transactions. This action can be reversed later
            </p>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[#24267A] mb-3">Reason for suspension</label>
              <select
                value={formData.reason}
                onChange={(e) => handleChange("reason", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 text-[#24267A] appearance-none bg-white"
              >
                <option value="">Select a reason</option>
                <option value="violation">Policy Violation</option>
                <option value="fraud">Suspected Fraud</option>
                <option value="inactivity">Inactivity</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#24267A] mb-3">Suspension Duration</label>
              <select
                value={formData.duration}
                onChange={(e) => handleChange("duration", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 text-[#24267A] appearance-none bg-white"
              >
                <option value="">Select duration</option>
                <option value="7days">7 Days</option>
                <option value="30days">30 Days</option>
                <option value="90days">90 Days</option>
                <option value="permanent">Permanent</option>
              </select>
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-sm font-semibold text-[#24267A] mb-3">Additional Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Enter any additional details about this suspension....."
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 text-[#24267A] resize-none h-32"
            />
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
            className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Suspend Account
          </button>
        </div>
      </div>
    </div>
  )
}
