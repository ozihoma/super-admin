"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { useTranslation } from "@/contexts/language-context"

interface Transaction {
  id: string
  customer: string
  agent: string
  type: string
  amount: string
  date: string
}

const TRANSACTIONS_DATA: Transaction[] = [
  {
    id: "TXN8950348",
    customer: "Emmanuel Okafor",
    agent: "AG001",
    type: "Transfer",
    amount: "N359,099",
    date: "26/12/2005",
  },
  {
    id: "TXN03857893",
    customer: "Jibrin Mahmood",
    agent: "AG002",
    type: "Deposite",
    amount: "N100,000",
    date: "26/12/2005",
  },
  {
    id: "TXN8950348S",
    customer: "Fatima Okafor",
    agent: "AG003",
    type: "Withdrawal",
    amount: "N359,099",
    date: "26/12/2005",
  },
  {
    id: "TXN03857893",
    customer: "Jibrin Mahmood",
    agent: "AG002",
    type: "Deposite",
    amount: "N100,000",
    date: "26/12/2005",
  },
  {
    id: "TXN8950348S",
    customer: "Fatima Okafor",
    agent: "AG003",
    type: "Withdrawal",
    amount: "N359,099",
    date: "26/12/2005",
  },
  {
    id: "TXN03857893",
    customer: "Aisha Bello",
    agent: "AG001",
    type: "Transfer",
    amount: "N100,000",
    date: "26/12/2005",
  },
  {
    id: "TXN8950348S",
    customer: "Fatima Okafor",
    agent: "AG003",
    type: "Withdrawal",
    amount: "N359,099",
    date: "26/12/2005",
  },
  {
    id: "TXN03857893",
    customer: "Aisha Bello",
    agent: "AG001",
    type: "Transfer",
    amount: "N100,000",
    date: "26/12/2005",
  },
]

export default function TransactionsPage() {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const filteredTransactions = TRANSACTIONS_DATA.filter(
    (transaction) =>
      transaction.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.agent.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.id.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col w-full md:w-auto">
        <Header title={t("transactions")} onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />

        {/* Content */}
        <div className="p-4 md:p-8 space-y-6 flex-1 overflow-auto">
          <h2 className="text-xl md:text-2xl font-semibold text-[#24267A]">{t("transactions")}</h2>

          <div className="flex justify-end">
            <div className="flex gap-3 max-w-md">
              <input
                type="text"
                placeholder={t("searchByName")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg bg-white text-[#24267A] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7A74AB] focus:border-transparent"
              />
              <button className="bg-[#7A74AB] text-white px-6 py-3 rounded-lg flex items-center justify-center hover:bg-[#6a6490] transition font-medium">
                <Search size={20} />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#2C2E6E] text-white">
                    <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">
                      {t("transactionID")}
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">{t("customer")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">{t("agent")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">{t("type")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">{t("amount")}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">{t("date")}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((transaction, idx) => (
                    <tr
                      key={`${transaction.id}-${idx}`}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="px-6 py-4 text-sm text-[#24267A] font-medium">{transaction.id}</td>
                      <td className="px-6 py-4 text-sm text-[#24267A]">{transaction.customer}</td>
                      <td className="px-6 py-4 text-sm text-[#24267A]">{transaction.agent}</td>
                      <td className="px-6 py-4 text-sm text-[#24267A]">{transaction.type}</td>
                      <td className="px-6 py-4 text-sm text-[#24267A] font-medium">{transaction.amount}</td>
                      <td className="px-6 py-4 text-sm text-[#24267A]">{transaction.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
