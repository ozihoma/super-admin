import type { Metadata } from "next"
import LoginPage from "./login/LoginPage"

export const metadata: Metadata = {
  title: "Super Admin Portal Login - Secure Access Dashboard",
  description:
    "Secure login portal for Super Admin Analytics Dashboard. Access comprehensive business insights, agent performance tracking, customer analytics, and transaction monitoring with advanced authentication.",
  keywords:
    "super admin login, admin portal, secure authentication, business analytics login, dashboard access, admin panel login",
}

export default function Page() {
  return <LoginPage />
}
