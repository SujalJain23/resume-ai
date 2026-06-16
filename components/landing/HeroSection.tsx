import Link from 'next/link'
import { TbArrowRight, TbSparkles } from 'react-icons/tb'

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl -z-10" />
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-sm text-purple-300 mb-8">
          <TbSparkles size={16} />
          <span>AI-Powered Application Kit for Indian Job Seekers</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          <span className="text-white">Stop Sending the</span>
          <br />
          <span className="gradient-text">Same CV to Every Job</span>
        </h1>

        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
          Every job posting is different. Your CV should be too. Get a tailored resume + matching cover letter 
          for each application — and land more interviews in less time.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/dashboard"
            className="btn-gradient px-8 py-4 rounded-full text-lg font-semibold flex items-center gap-2"
          >
            Get Started Free
            <TbArrowRight size={20} />
          </Link>
          <Link
            href="#how-it-works"
            className="px-8 py-4 rounded-full text-lg font-semibold text-white border border-purple-500/30 hover:bg-purple-500/10 transition-all"
          >
            See How It Works
          </Link>
        </div>

        {/* Avatar group + trust */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-dark-primary flex items-center justify-center text-xs font-bold text-white"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-400">
            Loved by <span className="text-white font-semibold">10,000+</span> job seekers
          </p>
        </div>

        {/* Company logos */}
        <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
          {['Infosys', 'TCS', 'Amazon', 'Google', 'Microsoft', 'JP Morgan'].map((company) => (
            <span key={company} className="text-xl font-bold text-gray-500">
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}