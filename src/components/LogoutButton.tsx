'use client'

import { Button } from "@/components/ui/button"
import { logout } from "@/app/auth/actions"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LogoutButton() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleLogout() {
    setLoading(true)
    try {
      await logout()
      toast.success("Logged out successfully")
      router.push("/")
      router.refresh()
    } catch (error) {
      toast.error("Failed to logout")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button 
      variant="outline" 
      disabled={loading}
      onClick={handleLogout}
      className="rounded-[1rem] px-6 h-10 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white transition-all font-medium shadow-sm"
    >
      {loading ? "Logging out..." : "Logout"}
    </Button>
  )
}
