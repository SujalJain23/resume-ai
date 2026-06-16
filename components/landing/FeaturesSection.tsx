import { TbFileText, TbMail, TbLayoutKanban, TbPalette, TbCheck, TbArrowRight } from 'react-icons/tb'
import Link from 'next/link'

export default function FeaturesSection() {
  const features = [
    {
      icon: <TbFileText size={32} className="text-cyan-400" />,
      title: 'Tailored Resumes That Pass ATS',
      description: 'Text-based PDFs with the right keywords. Your CV gets past the robots and into human hands.',
      highlights: ['ATS-optimized format', 'Keyword matching', '50+ company templates'],
    },
    {
      icon: <TbMail size={32} className="text-purple-400" />,
      title: 'AI Cover Letters That Match',
      description: 'Cover letters that reference the exact job requirements. No more generic templates.',
      highlights: ['Matches your resume', 'Job-specific content', 'Professional tone'],
    },
    {
      icon: <TbLayoutKanban size={32} className="text-pink-400" />,
      title: 'Job Tracker with Kanban Board',
      description: 'Track every application from wishlist to offer. Know which CV you sent where.',
      highlights: ['Kanban stages', 'Application history', 'Follow-up reminders'],
    },
    {
      icon: <TbPalette size={32} className="text-yellow-400" />,
      title: 'Design Studio for Your Brand',
      description: 'Colors, fonts, layouts — customize your CV to reflect your professional identity.',
      highlights: ['Multiple themes', 'Color customization', 'Font selection'],
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-white">Everything You Need to </span>
            <span className="gradient-text">Land the Job</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="glass-card p-8">
              <div className="w-14 h-14 rounded-xl bg-dark-primary/60 flex items-center justify-center mb-5">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 mb-5">{feature.description}</p>
              <ul className="space-y-2 mb-6">
                {feature.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2 text-sm text-gray-300">
                    <TbCheck size={16} className="text-green-400" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/dashboard"
            className="btn-gradient px-8 py-4 rounded-full text-lg font-semibold inline-flex items-center gap-2"
          >
            Generate Your First Application Kit
            <TbArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}