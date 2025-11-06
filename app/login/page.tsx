import type { Metadata } from "next"
import LoginPage from "./LoginPage"

export const metadata: Metadata = {
  title: "Super Admin Portal Login - Secure Access Dashboard",
  description: "Secure login portal for Super Admin Analytics Dashboard.",
}

export default function Page() {
  return <LoginPage />
}
