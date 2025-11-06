"use client"

import { useState } from "react"
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { Users2, Plus, AlertTriangle } from "lucide-react"
import { useTranslation } from "@/contexts/language-context"

const DashboardOverview = () => {
  const { t } = useTranslation()

  const [transactionData] = useState([
    { month: "Jan", value: 45000 },
    { month: "Feb", value: 55000 },
    { month: "Mar", value: 62000 },
    { month: "Apr", value: 58000 },
    { month: "May", value: 68000 },
    { month: "Jun", value: 72000 },
  ])

  const [customerGrowthData] = useState([
    { month: "Jan", value: 25000 },
    { month: "Feb", value: 28000 },
    { month: "Mar", value: 32000 },
    { month: "Apr", value: 38000 },
    { month: "May", value: 42000 },
    { month: "Jun", value: 49000 },
  ])

  const [agentPerformanceData] = useState([
    { name: "John", value: 5000 },
    { name: "Misha", value: 4200 },
    { name: "Jimi", value: 3800 },
    { name: "Anton", value: 3400 },
    { name: "Ravi", value: 2800 },
  ])

  const statusData = [
    { name: t("successful"), value: 841, color: "#22c55e" },
    { name: t("pending"), value: 183, color: "#fbbf24" },
    { name: t("failed"), value: 40, color: "#ef4444" },
  ]

  const recentAgents = [
    { name: "Alice John", id: "AG234", status: t("active") },
    { name: "Muso Ahmed", id: "AG233", status: t("active") },
    { name: "Jibrin Isah", id: "AG232", status: t("active") },
    { name: "Chike Eze", id: "AG232", status: t("pendingReview") },
    { name: "Ali Ali", id: "AG232", status: t("active") },
  ]

  const recentCustomers = [
    { name: "Alice John", id: "1234567890", status: t("approved") },
    { name: "Muso Ahmed", id: "2034847283", status: t("approved") },
    { name: "Chike Eze", id: "1827490623", status: t("pending") },
    { name: "Jibrin Isah", id: "1802840038", status: t("approved") },
    { name: "Ali Ali", id: "9840302373", status: t("approved") },
  ]

  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleExportAgentAnalytics = () => {
    console.log("[v0] Exporting Agent Analytics data...")
    // Placeholder for backend integration
    alert("Export functionality will be connected to backend endpoint")
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col w-full md:w-auto">
        <Header title={t("dashboardOverview")} onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />

        {/* Content */}
        <div className="p-4 md:p-8 space-y-6 flex-1 overflow-auto">
          <section>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
              <h2 className="text-lg md:text-xl font-semibold text-[#24267A]">{t("agentAnalytics")}</h2>
              <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                <button className="px-4 py-2 border border-border text-[#24267A] text-sm rounded-lg hover:bg-muted transition-colors">
                  {t("last30Days")} ›
                </button>
                <button
                  onClick={handleExportAgentAnalytics}
                  className="px-4 py-2 bg-[#7A74AB] text-white text-sm rounded-lg hover:bg-[#6A6499] transition-colors font-medium"
                >
                  📤 {t("export")}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Users2,
                  label: t("activeAgents"),
                  value: "1,098",
                  bgColor: "bg-[#10B981]/20",
                  iconColor: "#10B981",
                },
                {
                  icon: Plus,
                  label: t("newAgentMTD"),
                  value: "₦45,650",
                  bgColor: "bg-[#3B82F6]/20",
                  iconColor: "#3B82F6",
                },
                {
                  icon: AlertTriangle,
                  label: t("suspended"),
                  value: "23",
                  bgColor: "bg-[#F59E0B]/20",
                  iconColor: "#F59E0B",
                },
                {
                  icon: () => (
                    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M5.33331 12H7.99998V4H10.6666L15.2266 12H21.3333V4H24V12H26.6666V14.6667H24V17.3333H26.6666V20H24V28H21.3333L16.76 20H10.6666V28H7.99998V20H5.33331V17.3333H7.99998V14.6667H5.33331V12ZM10.6666 12H12.1733L10.6666 9.37333V12ZM10.6666 14.6667V17.3333H15.2266L13.7066 14.6667H10.6666ZM21.3333 22.6667V20H19.8L21.3333 22.6667ZM16.7466 14.6667L18.28 17.3333H21.3333V14.6667H16.7466Z"
                        fill="#7A74AB"
                      />
                    </svg>
                  ),
                  label: t("totalCommission"),
                  value: "₦256M",
                  bgColor: "bg-[#7A74AB]/20",
                  iconColor: "#7A74AB",
                },
              ].map((stat, idx) => (
                <div key={idx} className="bg-card rounded-lg p-4 md:p-6 border border-border">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-xs md:text-sm text-muted-foreground mb-1 font-normal">{stat.label}</p>
                      <p className="text-lg md:text-xl font-semibold text-[#24267A]">{stat.value}</p>
                    </div>
                    <div
                      className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}
                    >
                      {stat.icon && <stat.icon size={24} style={{ color: stat.iconColor }} />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold text-[#24267A] mb-6">{t("customerAnalytics")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: t("totalCustomers"), value: "45,678" },
                { label: t("newCustomersMTD"), value: "234" },
                { label: t("kycApprovalRate"), value: "94.5%" },
                { label: t("flaggedProfiles"), value: "45" },
              ].map((stat, idx) => (
                <div key={idx} className="bg-card rounded-lg p-4 md:p-6 border border-border">
                  <p className="text-xs md:text-sm text-muted-foreground mb-2 font-normal">{stat.label}</p>
                  <p className="text-xl md:text-2xl font-semibold text-[#24267A]">{stat.value}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold text-[#24267A] mb-6">{t("transactionAnalytics")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
              {[
                { label: t("totalTransactions"), value: "459,678" },
                { label: t("totalValue"), value: "₦2.34B" },
                { label: t("successRate"), value: "94.5%" },
                { label: t("reversalRate"), value: "1.23%", color: "text-destructive" },
                { label: t("openDisputes"), value: "12" },
              ].map((stat, idx) => (
                <div key={idx} className="bg-card rounded-lg p-4 md:p-6 border border-border">
                  <p className="text-xs md:text-sm text-muted-foreground mb-2 font-normal">{stat.label}</p>
                  <p className={`text-base md:text-lg font-semibold ${stat.color || "text-[#24267A]"}`}>{stat.value}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Transaction Volume Chart */}
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <h3 className="text-base md:text-lg font-semibold text-[#24267A] mb-4">{t("transactionVolume")}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={transactionData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7A74AB" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#7A74AB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#7A74AB"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorValue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Status Breakdown Chart */}
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <h3 className="text-base md:text-lg font-semibold text-[#24267A] mb-4">{t("statusBreakdown")}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-4">
                {statusData.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-xs md:text-sm text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Customer Growth Chart */}
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <h3 className="text-base md:text-lg font-semibold text-[#24267A] mb-4">{t("customerGrowth")}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={customerGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#24267A"
                    strokeWidth={2}
                    dot={{ fill: "#24267A", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Agent Performance Chart */}
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <h3 className="text-base md:text-lg font-semibold text-[#24267A] mb-4">{t("agentPerformance")}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={agentPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="value" fill="#7A74AB" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
            {/* Recent Agents */}
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <h3 className="text-base md:text-lg font-semibold text-[#24267A] mb-4">{t("recentAgent")}</h3>
              <div className="space-y-3">
                {recentAgents.map((agent, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-border last:border-0 gap-2"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#24267A] truncate">{agent.name}</p>
                      <p className="text-xs text-muted-foreground">{agent.id}</p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                        agent.status === t("active")
                          ? "bg-[#e8fff5] text-[#059669]"
                          : agent.status === t("pendingReview")
                            ? "bg-warning/20 text-warning"
                            : "bg-destructive/20 text-destructive"
                      }`}
                    >
                      {agent.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Customers */}
            <div className="bg-card rounded-lg p-4 md:p-6 border border-border">
              <h3 className="text-base md:text-lg font-semibold text-[#24267A] mb-4">{t("recentCustomer")}</h3>
              <div className="space-y-3">
                {recentCustomers.map((customer, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-border last:border-0 gap-2"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#24267A] truncate">{customer.name}</p>
                      <p className="text-xs text-muted-foreground">{customer.id}</p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                        customer.status === t("approved")
                          ? "bg-[#e8fff5] text-[#059669]"
                          : customer.status === t("pending")
                            ? "bg-warning/20 text-warning"
                            : "bg-destructive/20 text-destructive"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default DashboardOverview
