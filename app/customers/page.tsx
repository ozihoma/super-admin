"use client"

import { useState } from "react"
import { Search, Eye } from "lucide-react"
import { useRouter } from "next/navigation"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { useTranslation } from "@/contexts/language-context"

interface Customer {
  accountNumber: string
  name: string
  agent: string
  balance: string
  joinDate: string
  status: "Active" | "Flagged"
}

const CUSTOMERS_DATA: Customer[] = [
  {
    accountNumber: "1238945789",
    name: "Emmanuel Okafor",
    agent: "AG001",
    balance: "₦359,099",
    joinDate: "26/12/2005",
    status: "Active",
  },
  {
    accountNumber: "1927849932",
    name: "Jibrin Mahmood",
    agent: "AG002",
    balance: "₦84,000",
    joinDate: "26/12/2005",
    status: "Active",
  },
  {
    accountNumber: "9874678293",
    name: "Alice Johnson",
    agent: "AG003",
    balance: "₦400,000",
    joinDate: "26/12/2005",
    status: "Flagged",
  },
  {
    accountNumber: "1234567890",
    name: "Jibrin Mahmood",
    agent: "AG004",
    balance: "₦29,003",
    joinDate: "26/12/2005",
    status: "Active",
  },
  {
    accountNumber: "0123456789",
    name: "Bala Adamu",
    agent: "AG005",
    balance: "₦96,000",
    joinDate: "26/12/2005",
    status: "Active",
  },
]

export default function CustomersPage() {
  const router = useRouter()
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  // const [onboardModalOpen, setOnboardModalOpen] = useState(false)

  const filteredCustomers = CUSTOMERS_DATA.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.accountNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.agent.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleViewCustomer = (accountNumber: string) => {
    router.push(`/customers/${accountNumber}`)
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col w-full md:w-auto">
        <Header title={t("customerManagement")} onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />

        {/* Content */}
        <div className="p-4 md:p-8 space-y-6 flex-1 overflow-auto">
          <h2 className="text-lg md:text-xl font-semibold text-[#24267A]">{t("customersManagement")}</h2>

          {/* Stats */}
          <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
            <p className="text-xs md:text-sm text-muted-foreground mb-2 font-normal">{t("totalTransactions")}</p>
            <p className="text-xl md:text-2xl font-semibold text-[#24267A]">₦124,998</p>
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
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("accountNumber")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("name")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("agent")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("balance")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("joinDate")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("status")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">{t("action")}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer, idx) => (
                    <tr
                      key={customer.accountNumber}
                      className={`border-b border-border hover:bg-muted transition ${
                        idx % 2 === 1 ? "bg-[#F5F5F5]" : ""
                      }`}
                    >
                      <td className="px-6 py-4 text-sm text-[#242579] font-semibold">{customer.accountNumber}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{customer.name}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{customer.agent}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{customer.balance}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{customer.joinDate}</td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            customer.status === "Active" ? "bg-[#e8fff5] text-[#059669]" : "bg-[#ffebee] text-[#c62828]"
                          }`}
                        >
                          {customer.status === "Active" ? t("active") : t("flagged")}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <button
                          onClick={() => handleViewCustomer(customer.accountNumber)}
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

      {/* Onboard Customer Modal */}
      {/* <OnboardCustomerModal isOpen={onboardModalOpen} onClose={() => setOnboardModalOpen(false)} /> */}
    </div>
  )
}
