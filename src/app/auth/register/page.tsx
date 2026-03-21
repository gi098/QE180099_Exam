'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { signup } from "../actions"
import { Crown, ArrowRight } from "lucide-react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    const result = await signup(formData)
    
    if (result?.error) {
      toast.error(result.error)
      setLoading(false)
    } else {
      toast.success("Account created successfully!", {
        description: "Please check your email to confirm your account."
      })
      router.push("/auth/login")
      router.refresh()
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center bg-[#eff6ff] bg-[url('https://images.unsplash.com/photo-1509803874385-db7c23652552?auto=format&fit=crop&q=80&w=2000')]">
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>
      
      <Card className="w-full max-w-md bg-white/30 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-[36px] overflow-hidden relative z-10 my-10">
        <CardHeader className="space-y-4 text-center pb-2 pt-12 border-b-0 mb-0">
          <div className="flex justify-center mb-1">
            <div className="h-12 w-12 rounded-full border border-[#140f1e]/20 flex items-center justify-center bg-white/50">
              <Crown className="h-5 w-5 text-[#140f1e]" />
            </div>
          </div>
          <h1 className="text-[28px] font-serif font-bold tracking-tight text-[#140f1e] mt-4">Recipe Haven</h1>
          <div className="pt-2 flex flex-col items-center">
            <h2 className="text-[10px] font-bold tracking-[0.25em] uppercase mb-2 text-gray-600">Create Account</h2>
            <p className="text-[13px] font-light text-gray-700">
              Begin your journey into the world of exclusive culinary inspirations.
            </p>
          </div>
        </CardHeader>
        <form action={handleSubmit}>
          <CardContent className="space-y-4 pb-10 px-8 pt-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[11px] font-bold tracking-widest text-gray-700 ml-1 uppercase">Full Name</Label>
              <Input id="name" name="name" type="text" placeholder="John Doe" required 
                className="h-[52px] bg-white/50 border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/70 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] rounded-2xl px-5 transition-all outline-none" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-[11px] font-bold tracking-widest text-gray-700 ml-1 uppercase">Phone</Label>
              <Input id="phone" name="phone" type="tel" placeholder="0123456789" required 
                className="h-[52px] bg-white/50 border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/70 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] rounded-2xl px-5 transition-all outline-none" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[11px] font-bold tracking-widest text-gray-700 ml-1 uppercase">Email</Label>
              <Input id="email" name="email" type="email" placeholder="name@example.com" required 
                className="h-[52px] bg-white/50 border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/70 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] rounded-2xl px-5 transition-all outline-none" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[11px] font-bold tracking-widest text-gray-700 ml-1 uppercase">Password</Label>
              <Input id="password" name="password" type="password" placeholder="••••••••" required 
                className="h-[52px] bg-white/50 border-white/30 text-gray-900 placeholder:text-gray-500 focus:bg-white/70 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] rounded-2xl px-5 tracking-[0.2em] transition-all outline-none" />
            </div>
            
            <div className="pt-6 space-y-6">
              <Button disabled={loading} className="w-full h-[52px] rounded-2xl bg-[#2563eb] text-white hover:bg-[#3b82f6] font-semibold text-[15px] transition-all flex items-center justify-center gap-2 group shadow-md" type="submit">
                {loading ? "Creating Account..." : "Create Account"} <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </Button>
              <div className="text-center text-[13px] text-gray-700 font-light">
                Already have an account?{" "}
                <Link className="font-bold text-[#2563eb] hover:underline transition-all" href="/auth/login">
                  Sign In
                </Link>
              </div>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  )
}

