import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import LogoutButton from './LogoutButton'

export default async function Header() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <header className="border-b border-blue-900/10 bg-[#eff6ff] sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-[22px] font-serif font-bold text-[#140f1e] tracking-widest uppercase">
          Recipe Haven
        </Link>
        <nav className="flex items-center space-x-6">
          {user ? (
            <>
              <span className="text-[13px] font-medium tracking-wide text-gray-500 hidden md:inline">
                {user.user_metadata?.name || user.email}
              </span>
              <LogoutButton />
            </>
          ) : (
            <>
               <Link href="/auth/login" className="text-[14px] font-medium text-gray-700 hover:text-[#3b82f6] transition-colors">
                Log In
              </Link>
              <Link href="/auth/register">
                <Button size="sm" className="rounded-full px-7 font-bold bg-[#2563eb] hover:bg-[#3b82f6] text-white tracking-wide text-[14px] shadow-sm">
                  Register
                </Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
