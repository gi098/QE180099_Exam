'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { login } from "../actions"
import { Crown } from "lucide-react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    const result = await login(formData)
    
    if (result?.error) {
      toast.error(result.error)
      setLoading(false)
    } else {
      toast.success("Welcome back!")
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center bg-[#eff6ff] bg-[url('https://images.unsplash.com/photo-1509803874385-db7c23652552?auto=format&fit=crop&q=80&w=2000')]">
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>
      
      <Card className="w-full max-w-md bg-white/30 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-[36px] overflow-hidden relative z-10">
        <CardHeader className="space-y-4 text-center pb-2 pt-12 border-b-0 mb-0">
          <div className="flex justify-center mb-1">
            <div className="h-12 w-12 rounded-full border border-[#140f1e]/20 flex items-center justify-center bg-white/50">
              <Crown className="h-5 w-5 text-[#140f1e]" />
            </div>
          </div>
          <h1 className="text-[28px] font-serif font-bold tracking-tight text-[#140f1e] mt-4">Glow Haven</h1>
          <div className="pt-2 flex flex-col items-center">
            <h2 className="text-[10px] font-bold tracking-[0.25em] uppercase mb-2 text-gray-600">Welcome Back</h2>
            <p className="text-[13px] font-light text-gray-700">
              Sign in to access your curated collection.
            </p>
          </div>
        </CardHeader>
        <form action={handleSubmit}>
          <CardContent className="space-y-5 pb-10 px-8 pt-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[11px] font-bold tracking-widest text-gray-700 ml-1 uppercase">Email</Label>
              <Input id="email" name="email" type="email" placeholder="name@example.com" required 
                className="h-[52px] bg-white/50 border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/70 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] rounded-2xl px-5 transition-all outline-none" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <Label htmlFor="password" className="text-[11px] font-bold tracking-widest text-gray-700 uppercase">Password</Label>
                <Link href="#" className="text-[11px] text-gray-600 hover:text-[#3b82f6] transition-colors font-medium">Forgot Password?</Link>
              </div>
              <Input id="password" name="password" type="password" placeholder="••••••••" required 
                className="h-[52px] bg-white/50 border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/70 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] rounded-2xl px-5 tracking-[0.2em] transition-all outline-none" />
            </div>
            
            <div className="pt-6 space-y-6">
              <Button disabled={loading} className="w-full h-[52px] rounded-2xl bg-[#2563eb] text-white hover:bg-[#3b82f6] font-semibold text-[15px] transition-all shadow-md" type="submit">
                {loading ? "Signing in..." : "Sign In"}
              </Button>
              <div className="text-center text-[13px] text-gray-700 font-light">
                Don't have an account?{" "}
                <Link className="font-bold text-[#2563eb] hover:underline transition-all" href="/auth/register">
                  Join Glow Haven
                </Link>
              </div>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  )
}

