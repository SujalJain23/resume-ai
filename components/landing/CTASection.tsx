import Link from 'next/link'
import { TbArrowRight } from 'react-icons/tb'

export default function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500" />
          
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-white">Your Next Job Application, </span>
            <span className="gradient-text">Done in 60 Seconds</span>
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Create a free account and build your professional CV + cover letter in minutes.
          </p>
          
          <Link
            href="/dashboard"
            className="btn-gradient px-8 py-4 rounded-full text-lg font-semibold inline-flex items-center gap-2"
          >
            Create Your First Application Kit
            <TbArrowRight size={20} />
          </Link>

          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-dark-secondary flex items-center justify-center text-xs font-bold text-white"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-400">
              Loved by <span className="text-white font-semibold">10,000+</span> job seekers
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}