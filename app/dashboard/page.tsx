import type { Metadata } from "next"
import DashboardOverview from "./DashboardOverview"

export const metadata: Metadata = {
  title: "Dashboard Overview - Super Admin Analytics Portal",
  description:
    "Comprehensive dashboard overview featuring agent analytics, customer insights, transaction monitoring, and real-time performance metrics for effective business management and administrative control.",
  keywords:
    "dashboard overview, agent analytics, customer analytics, transaction analytics, business metrics, admin dashboard, performance monitoring, real-time insights",
}

export default function Page() {
  return <DashboardOverview />
}
