"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import {
  ChevronLeft,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Building2,
  MapPinIcon,
  Eye,
  EyeOff,
  X,
  LayoutDashboard,
  Users,
  UserCheck,
  ArrowRightLeft,
  Headphones,
  LogOut,
} from "lucide-react"
import Header from "@/components/header"
import EditAgentModal from "@/components/edit-agent-modal"
import SuspendAccountModal from "@/components/suspend-account-modal"
import { useTranslation } from "@/contexts/language-context"

interface RecentTransaction {
  id: string
  date: string
  type: string
  customer: string
  amount: string
  commission: string
  status: "Completed" | "Pending"
}

interface EnrolledCustomer {
  id: string
  name: string
  phone: string
  enrollmentDate: string
  accountType: string
  status: "Active" | "Suspended"
}

interface ActivityLog {
  action: string
  details: string
  timeStamp: string
  status: "Success" | "Pending" | "Failed"
}

const AGENT_DETAILS = {
  AG001: {
    name: "Jibrin Mahmood",
    code: "AG001",
    status: "Active",
    avatar: "👤",
    phone: "+234 803 456 7890",
    email: "jibrin.mahmood@email.com",
    location: "Kano",
    joinDate: "26/12/2005",
    accountType: "Individual",
    address: "15 Independence Avenue, Kano State",
    commissionBalance: "₦2,450,485.50",
    totalTransactions: "₦230,000",
    customersEnrolled: "47",
  },
  AG002: {
    name: "Jibrin Mahmood",
    code: "AG002",
    status: "Active",
    avatar: "👤",
    phone: "+234 803 456 7890",
    email: "jibrin.mahmood@email.com",
    location: "Katsina",
    joinDate: "26/12/2005",
    accountType: "Business",
    address: "15 Independence Avenue, Kano State",
    commissionBalance: "₦2,450,485.50",
    totalTransactions: "₦230,000",
    customersEnrolled: "47",
  },
}

const RECENT_TRANSACTIONS: RecentTransaction[] = [
  {
    id: "TXN001",
    date: "23/10/2025",
    type: "Deposit",
    customer: "Abel Damina",
    amount: "₦50,000",
    commission: "₦500",
    status: "Completed",
  },
  {
    id: "TXN002",
    date: "23/10/2025",
    type: "Withdrawal",
    customer: "John Dauda",
    amount: "₦10,000",
    commission: "₦100",
    status: "Completed",
  },
  {
    id: "TXN003",
    date: "23/10/2025",
    type: "Enrollment",
    customer: "Sarah Adams",
    amount: "N0",
    commission: "₦1,500",
    status: "Completed",
  },
  {
    id: "TXN004",
    date: "23/10/2025",
    type: "Enrollment",
    customer: "Jide Ayo",
    amount: "N0",
    commission: "₦1,500",
    status: "Completed",
  },
]

const ENROLLED_CUSTOMERS: EnrolledCustomer[] = [
  {
    id: "CUST001",
    name: "Ali Ahmed",
    phone: "0801 234 5678",
    enrollmentDate: "14/10/2025",
    accountType: "Savings",
    status: "Active",
  },
  {
    id: "CUST002",
    name: "Azubike Eze",
    phone: "0801 234 5678",
    enrollmentDate: "14/10/2025",
    accountType: "Savings",
    status: "Active",
  },
  {
    id: "CUST003",
    name: "Zainab Sani",
    phone: "0801 234 5678",
    enrollmentDate: "14/10/2025",
    accountType: "Current",
    status: "Active",
  },
]

const ACTIVITY_LOG: ActivityLog[] = [
  {
    action: "Processed Withdrawal",
    details: "Withdrawal of ₦24,000 for Jane Smith",
    timeStamp: "23/10/2024 11:20 AM",
    status: "Success",
  },
  {
    action: "Customer Enrollment",
    details: "Enrolled Sarah Adams - Account CUST0020",
    timeStamp: "23/10/2024 11:20 AM",
    status: "Success",
  },
  {
    action: "Login",
    details: "Logged in from tablet device",
    timeStamp: "23/10/2024 11:20 AM",
    status: "Success",
  },
  {
    action: "Processed Transfer",
    details: "Transfer of ₦100,000 to Mike Johnson",
    timeStamp: "23/10/2024 11:20 AM",
    status: "Success",
  },
]

export default function AgentDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const agentId = params.agentId as string
  const agent = AGENT_DETAILS[agentId as keyof typeof AGENT_DETAILS]
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState("transactions")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showCommissionBalance, setShowCommissionBalance] = useState(true)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showSuspendModal, setShowSuspendModal] = useState(false)
  const [expandedActivityLogs, setExpandedActivityLogs] = useState(false)
  const [expandedCustomers, setExpandedCustomers] = useState(false)
  const [expandedTransactions, setExpandedTransactions] = useState(false)

  const handleMenuItemClick = () => {
    if (window.innerWidth < 768) {
      setMobileMenuOpen(false)
    }
  }

  if (!agent) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-background">
        <p className="text-xl text-foreground">{t("agentNotFound")}</p>
        <button onClick={() => router.back()} className="mt-4 text-[#7A74AB] hover:text-[#6a6490]">
          {t("goBack")}
        </button>
      </div>
    )
  }

  const menuItems = [
    { icon: LayoutDashboard, label: t("dashboard"), href: "/dashboard" },
    { icon: Users, label: t("agents"), href: "/agents" },
    { icon: UserCheck, label: t("customers"), href: "/customers" },
    { icon: ArrowRightLeft, label: t("transactions"), href: "/transactions" },
    { icon: Headphones, label: t("support"), href: "/support" },
  ]

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-48" : "w-20"
        } bg-[#24267A] text-primary-foreground transition-all duration-300 overflow-hidden flex flex-col border-r border-[#24267A]/30 fixed md:relative h-screen z-40 md:z-auto ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-4 border-b border-[#24267A]/30 flex items-center justify-between flex-shrink-0">
          {sidebarOpen ? (
            <>
              <div className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0">
                <img src="/img_sidebar_logo.png" alt="Fintech Logo" className="w-full h-full object-contain" />
              </div>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="w-10 h-10 hover:bg-white/5 rounded transition-colors flex-shrink-0 hidden md:flex items-center justify-center"
                aria-label="Toggle sidebar"
              >
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="8" y="8" width="24" height="24" rx="4" stroke="white" strokeWidth="1.5" opacity="0.7" />
                  <path
                    d="M24 16L18 20L24 24"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.7"
                  />
                  <line
                    x1="16"
                    y1="16"
                    x2="16"
                    y2="24"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </button>
            </>
          ) : (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-10 h-10 hover:bg-white/5 rounded transition-colors flex-shrink-0 hidden md:flex items-center justify-center mx-auto"
              aria-label="Toggle sidebar"
            >
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="8" width="24" height="24" rx="4" stroke="white" strokeWidth="1.5" opacity="0.7" />
                <path
                  d="M16 16L22 20L16 24"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.7"
                />
                <line
                  x1="24"
                  y1="16"
                  x2="24"
                  y2="24"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1 hover:bg-[#24267A]/40 rounded transition-colors flex-shrink-0 md:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              onClick={handleMenuItemClick}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.label === t("agents")
                  ? "bg-[#24267A]/40 text-primary-foreground"
                  : "text-primary-foreground/70 hover:bg-[#24267A]/20 hover:text-primary-foreground"
              }`}
              aria-label={item.label}
            >
              <item.icon size={20} className="flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="border-t border-[#24267A]/30 p-4">
          <Link
            href="/"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-primary-foreground/70 hover:bg-[#24267A]/20 hover:text-primary-foreground transition-colors"
            aria-label={t("logout")}
          >
            <LogOut size={20} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium">{t("logout")}</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col w-full md:w-auto">
        <Header title={t("agentDetails")} onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />

        {/* Content */}
        <div className="p-4 md:p-8 space-y-6 flex-1 overflow-auto">
          {/* Back Button */}
          <button
            onClick={() => router.push("/agents")}
            className="flex items-center gap-2 text-[#7A74AB] hover:text-[#6a6490] transition font-semibold"
          >
            <ChevronLeft size={20} />
            {t("backToAgents")}
          </button>

          {/* Agent Profile */}
          <div className="bg-card rounded-lg border border-border p-4 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8">
              <div className="flex items-start gap-6 mb-6 md:mb-0">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-muted rounded-full flex items-center justify-center text-3xl md:text-4xl flex-shrink-0">
                  {agent.avatar}
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-[#24267A] mb-2">{agent.name}</h2>
                  <p className="text-[#24267A] mb-3 font-medium">{agent.code}</p>
                  <span className="inline-block px-3 py-1 bg-[#e8fff5] text-[#059669] rounded-full text-xs font-semibold">
                    {agent.status}
                  </span>
                </div>
              </div>
              <div className="flex gap-4 w-full md:w-auto flex-col sm:flex-row">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="bg-[#24267A] text-[#FFA726] px-6 py-3 rounded-lg font-semibold hover:bg-[#1a1a5a] transition"
                >
                  {t("editDetails")}
                </button>
                <button
                  onClick={() => setShowSuspendModal(true)}
                  className="bg-destructive text-white px-6 py-3 rounded-lg font-semibold hover:bg-destructive/90 transition"
                >
                  {t("suspendAccount")}
                </button>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <div className="flex gap-4">
                <Phone size={24} className="text-[#7A74AB] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#24267A] mb-1 font-medium">{t("phoneNumber")}</p>
                  <p className="font-semibold text-[#24267A]">{agent.phone}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail size={24} className="text-[#7A74AB] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#24267A] mb-1 font-medium">{t("emailAddress")}</p>
                  <p className="font-semibold text-[#24267A]">{agent.email}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin size={24} className="text-[#7A74AB] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#24267A] mb-1 font-medium">{t("location")}</p>
                  <p className="font-semibold text-[#24267A]">{agent.location}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Calendar size={24} className="text-[#7A74AB] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#24267A] mb-1 font-medium">{t("joinDate")}</p>
                  <p className="font-semibold text-[#24267A]">{agent.joinDate}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Building2 size={24} className="text-[#7A74AB] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#24267A] mb-1 font-medium">{t("type")}</p>
                  <p className="font-semibold text-[#24267A]">{agent.accountType}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPinIcon size={24} className="text-[#7A74AB] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#24267A] mb-1 font-medium">{t("address")}</p>
                  <p className="font-semibold text-[#24267A]">{agent.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border overflow-hidden">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs md:text-sm text-[#24267A] font-medium">{t("commissionBalance")}</p>
                <button
                  onClick={() => setShowCommissionBalance(!showCommissionBalance)}
                  className="text-[#7A74AB] hover:text-[#6a6490] transition p-1 flex-shrink-0"
                  aria-label="Toggle visibility"
                >
                  {showCommissionBalance ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-[#24267A] break-words">
                {showCommissionBalance ? agent.commissionBalance : "••••••••••••"}
              </p>
            </div>
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <p className="text-xs md:text-sm text-[#24267A] mb-2 font-medium">{t("totalTransaction")}</p>
              <p className="text-2xl md:text-3xl font-bold text-[#24267A]">{agent.totalTransactions}</p>
            </div>
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <p className="text-xs md:text-sm text-[#24267A] mb-2 font-medium">{t("customersEnrolled")}</p>
              <p className="text-2xl md:text-3xl font-bold text-[#24267A]">{agent.customersEnrolled}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-card rounded-lg border border-border">
            <div className="border-b border-border px-4 md:px-8 flex gap-8 overflow-x-auto">
              {["transactions", "customers", "activity"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                    activeTab === tab
                      ? "border-[#24267A] text-[#24267A]"
                      : "border-transparent text-muted-foreground hover:text-[#24267A]"
                  }`}
                >
                  {tab === "transactions" && t("recentTransactions")}
                  {tab === "customers" && t("enrolledCustomers")}
                  {tab === "activity" && t("activityLog")}
                </button>
              ))}
            </div>

            {/* Transactions Tab */}
            {activeTab === "transactions" && (
              <div className="p-4 md:p-8">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("transactionID")}</th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("date")}</th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("type")}</th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("customer")}</th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("amount")}</th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("commission")}</th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("status")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(expandedTransactions ? RECENT_TRANSACTIONS : RECENT_TRANSACTIONS.slice(0, 2)).map((tx, idx) => (
                        <tr
                          key={tx.id}
                          className={`border-b border-border hover:bg-muted transition ${
                            idx % 2 === 1 ? "bg-[#F5F5F5]" : ""
                          }`}
                        >
                          <td className="py-4 px-4 text-[#24267A] font-semibold">{tx.id}</td>
                          <td className="py-4 px-4 text-[#24267A]">{tx.date}</td>
                          <td className="py-4 px-4 text-[#24267A]">{tx.type}</td>
                          <td className="py-4 px-4 text-[#24267A]">{tx.customer}</td>
                          <td className="py-4 px-4 text-[#24267A]">{tx.amount}</td>
                          <td className="py-4 px-4 text-[#24267A]">{tx.commission}</td>
                          <td className="py-4 px-4">
                            <span className="px-3 py-1 bg-[#e8fff5] text-[#059669] rounded-full text-xs font-semibold">
                              {tx.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  onClick={() => setExpandedTransactions(!expandedTransactions)}
                  className="text-[#7A74AB] hover:text-[#6a6490] font-semibold mt-6 flex items-center gap-2 mx-auto"
                >
                  {expandedTransactions ? t("showLess") : t("viewAll")} {t("transactionsText")} →
                </button>
              </div>
            )}

            {activeTab === "customers" && (
              <div className="p-4 md:p-8">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("customer")} ID</th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("name")}</th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("phoneNumber")}</th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">
                          {t("enrollment")} {t("date")}
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">
                          {t("account")} {t("type")}
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-[#24267A]">{t("status")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(expandedCustomers ? ENROLLED_CUSTOMERS : ENROLLED_CUSTOMERS.slice(0, 2)).map(
                        (customer, idx) => (
                          <tr
                            key={customer.id}
                            className={`border-b border-border hover:bg-muted transition ${
                              idx % 2 === 1 ? "bg-[#F5F5F5]" : ""
                            }`}
                          >
                            <td className="py-4 px-4 text-[#24267A] font-semibold">{customer.id}</td>
                            <td className="py-4 px-4 text-[#24267A]">{customer.name}</td>
                            <td className="py-4 px-4 text-[#24267A]">{customer.phone}</td>
                            <td className="py-4 px-4 text-[#24267A]">{customer.enrollmentDate}</td>
                            <td className="py-4 px-4 text-[#24267A]">{customer.accountType}</td>
                            <td className="py-4 px-4">
                              <span className="px-3 py-1 bg-[#e8fff5] text-[#059669] rounded-full text-xs font-semibold">
                                {customer.status}
                              </span>
                            </td>
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>
                <button
                  onClick={() => setExpandedCustomers(!expandedCustomers)}
                  className="text-[#7A74AB] hover:text-[#6a6490] font-semibold mt-6 flex items-center gap-2 mx-auto"
                >
                  {expandedCustomers ? t("showLess") : t("viewAll")} {t("customersText")} →
                </button>
              </div>
            )}

            {activeTab === "activity" && (
              <div className="p-4 md:p-8">
                <div className="space-y-4">
                  {(expandedActivityLogs ? ACTIVITY_LOG : ACTIVITY_LOG.slice(0, 2)).map((log, idx) => (
                    <div key={idx} className="p-4 bg-[#F5F5F5] rounded-lg border-l-4 border-[#24267A]">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-bold text-[#24267A]">{log.action}</h4>
                        <p className="text-xs text-muted-foreground">{log.timeStamp}</p>
                      </div>
                      <p className="text-sm text-[#24267A] mb-1">{log.details}</p>
                      <p className="text-xs">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold inline-block ${
                            log.status === "Success"
                              ? "bg-[#e8fff5] text-[#059669]"
                              : log.status === "Pending"
                                ? "bg-[#fff0b5] text-[#d97706]"
                                : "bg-[#ffebee] text-[#c62828]"
                          }`}
                        >
                          {log.status}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setExpandedActivityLogs(!expandedActivityLogs)}
                  className="text-[#7A74AB] hover:text-[#6a6490] font-semibold mt-6 flex items-center gap-2 mx-auto"
                >
                  {expandedActivityLogs ? t("showLess") : t("viewAll")} {t("activitiesText")} →
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <EditAgentModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        agentData={{
          name: agent?.name || "",
          code: agent?.code || "",
          phone: agent?.phone || "",
          email: agent?.email || "",
          location: agent?.location || "",
          accountType: agent?.accountType || "",
          address: agent?.address || "",
          status: agent?.status || "",
        }}
      />
      <SuspendAccountModal isOpen={showSuspendModal} onClose={() => setShowSuspendModal(false)} />
    </div>
  )
}
