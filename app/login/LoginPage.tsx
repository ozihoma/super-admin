"use client"
import { useState } from "react"
import type React from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState<string>("admin@bankina.com")
  const [password, setPassword] = useState<string>("")
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>("")

  const router = useRouter()

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setEmail(e.target.value)
    if (error) setError("")
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setPassword(e.target.value)
    if (error) setError("")
  }

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()

    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      router.push("/dashboard")
    } catch (err) {
      setError("Invalid credentials. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="w-full min-h-screen flex items-center justify-center bg-[#f5f5f7] px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-[16px] shadow-lg p-8">
        {/* Shield Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-[#fffbe6] rounded-full flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M24 2L8 10V22C8 32 24 44 24 44C24 44 40 32 40 22V10L24 2Z"
                stroke="#d4a017"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1e1b4b] mb-2">Super Admin Portal</h1>
          <p className="text-[#6b7280] text-base">Sign in access dashboard</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSignIn} className="space-y-6">
          {/* Email Field */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#1e1b4b]">Email</label>
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="admin@bankina.com"
              disabled={isLoading}
              required
              className="w-full px-4 py-3 border border-[#8b7fb8] rounded-[12px] text-[#1e1b4b] focus:outline-none focus:ring-2 focus:ring-[#7373ae] focus:border-transparent"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#1e1b4b]">Password</label>
            <input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter password"
              disabled={isLoading}
              required
              className="w-full px-4 py-3 border border-[#e5e7eb] rounded-[12px] text-[#1e1b4b] placeholder-[#d1d5db] focus:outline-none focus:ring-2 focus:ring-[#7373ae] focus:border-transparent"
            />
          </div>

          {/* Error Message */}
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[#242579] text-white font-semibold rounded-[12px] hover:bg-[#1a1b5a] disabled:opacity-50 transition-colors"
          >
            {isLoading ? "Signing In..." : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  )
}
