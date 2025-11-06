"use client"

import { useState } from "react"
import { Search, Eye } from "lucide-react"
import { useRouter } from "next/navigation"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import OnboardAgentModal from "@/components/onboard-agent-modal"
import { useTranslation } from "@/contexts/language-context"

interface Agent {
  code: string
  name: string
  type: string
  location: string
  joinDate: string
  totalTransaction: string
  status: "Active" | "Suspended"
}

const AGENTS_DATA: Agent[] = [
  {
    code: "AG001",
    name: "Alice Johnson",
    type: "Individual",
    location: "Kano",
    joinDate: "26/12/2005",
    totalTransaction: "N200,000",
    status: "Active",
  },
  {
    code: "AG002",
    name: "Jibrin Mahmood",
    type: "Business",
    location: "Katsina",
    joinDate: "26/12/2005",
    totalTransaction: "26/12/2005",
    status: "Active",
  },
  {
    code: "AG003",
    name: "Alice Johnson",
    type: "Individual",
    location: "Kano",
    joinDate: "26/12/2005",
    totalTransaction: "N200,000",
    status: "Suspended",
  },
  {
    code: "AG004",
    name: "Jibrin Mahmood",
    type: "Individual",
    location: "Zamfara",
    joinDate: "26/12/2005",
    totalTransaction: "26/12/2005",
    status: "Active",
  },
  {
    code: "AG006",
    name: "Bala Adamu",
    type: "Individual",
    location: "Kano",
    joinDate: "26/12/2005",
    totalTransaction: "N200,000",
    status: "Suspended",
  },
]

export default function AgentsPage() {
  const router = useRouter()
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [onboardModalOpen, setOnboardModalOpen] = useState(false)

  const filteredAgents = AGENTS_DATA.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.location.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleViewAgent = (agentCode: string) => {
    router.push(`/agents/${agentCode}`)
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col w-full md:w-auto">
        <Header title={t("agentManagement")} onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />

        {/* Content */}
        <div className="p-4 md:p-8 space-y-6 flex-1 overflow-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-xl md:text-2xl font-semibold text-[#24267A]">{t("agentManagement")}</h2>
            <button
              onClick={() => setOnboardModalOpen(true)}
              className="bg-[#24267A] text-white px-4 py-2 md:px-6 md:py-3 rounded-lg font-semibold hover:bg-[#1a1a5a] transition flex items-center gap-2 whitespace-nowrap w-full md:w-auto justify-center md:justify-start"
            >
              <span>+</span> {t("onboardNewAgent")}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <p className="text-xs md:text-sm text-muted-foreground mb-2 font-normal">{t("totalCommissionsPaid")}</p>
              <p className="text-xl md:text-2xl font-semibold text-[#24267A]">₦45,678,294.98</p>
            </div>
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <p className="text-xs md:text-sm text-muted-foreground mb-2 font-normal">{t("totalAgents")}</p>
              <p className="text-xl md:text-2xl font-semibold text-[#24267A]">1,234</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex justify-end">
            <div className="flex gap-3 max-w-md">
              <input
                type="text"
                // Translate placeholder
                placeholder={t("searchByName")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-3 border border-border rounded-lg bg-card text-[#242579] placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#7A74AB]"
              />
              <button className="bg-[#7A74AB] text-white px-6 py-3 rounded-lg flex items-center justify-center hover:bg-[#6a6490] transition font-medium">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#24267A] text-white">
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("agentCode")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("name")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("type")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("location")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("joinDate")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("totalTransaction")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("status")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("action")}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAgents.map((agent, idx) => (
                    <tr
                      key={agent.code}
                      className={`border-b border-border hover:bg-muted transition ${
                        idx % 2 === 1 ? "bg-[#F5F5F5]" : ""
                      }`}
                    >
                      <td className="px-6 py-4 text-sm text-[#242579] font-semibold">{agent.code}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{agent.name}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{agent.type}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{agent.location}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{agent.joinDate}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{agent.totalTransaction}</td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            agent.status === "Active" ? "bg-[#e8fff5] text-[#059669]" : "bg-[#fff0b5] text-[#d97706]"
                          }`}
                        >
                          {agent.status === "Active" ? t("active") : t("suspended")}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <button
                          onClick={() => handleViewAgent(agent.code)}
                          className="text-muted-foreground hover:text-[#7A74AB] transition"
                        >
                          <Eye size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Onboard Agent Modal */}
      <OnboardAgentModal isOpen={onboardModalOpen} onClose={() => setOnboardModalOpen(false)} />
    </div>
  )
}
