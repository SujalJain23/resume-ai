import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import LogoutButton from './LogoutButton'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { TbUser, TbCreditCard, TbHome, TbLayoutDashboard, TbLayoutKanban } from 'react-icons/tb'

export default async function Header() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-primary/90 backdrop-blur-md border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-lg">
              R
            </Link>
            <div>
              <h1 className="text-xl font-bold gradient-text">Resume AI</h1>
              <p className="text-xs text-gray-400">ATS-Optimized Resumes for Indian Companies</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <nav className="hidden sm:flex items-center gap-1">
              <Link href="/" className="px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all flex items-center gap-1">
                <TbHome size={16} />
                Home
              </Link>
              <Link href="/pricing" className="px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all flex items-center gap-1">
                <TbCreditCard size={16} />
                Pricing
              </Link>
              {user && (
                <>
                  <Link href="/dashboard" className="px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all flex items-center gap-1">
                    <TbLayoutDashboard size={16} />
                    Dashboard
                  </Link>
                  <Link href="/job-tracker" className="px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all flex items-center gap-1">
                    <TbLayoutKanban size={16} />
                    Tracker
                  </Link>
                  <Link href="/account" className="px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-purple-600/20 transition-all flex items-center gap-1">
                    <TbUser size={16} />
                    Account
                  </Link>
                </>
              )}
            </nav>

            <div className="flex items-center gap-3">
              {!user ? (
                <>
                  <Link href="/auth/login" className="px-4 py-2 rounded-lg text-sm text-gray-300 hover:text-white transition-all">
                    Sign In
                  </Link>
                  <Link href="/auth/signup" className="px-4 py-2 rounded-lg text-sm bg-purple-600 text-white hover:bg-purple-700 transition-all">
                    Sign Up
                  </Link>
                </>
              ) : (
                <LogoutButton />
              )}
              <a href="#" className="text-gray-400 hover:text-white transition-colors hidden sm:block">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors hidden sm:block">
                <FaLinkedin size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors hidden sm:block">
                <FaGithub size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}