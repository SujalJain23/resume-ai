import { TbFilter, TbCopy, TbTrack } from 'react-icons/tb'

export default function ProblemSection() {
  const problems = [
    {
      icon: <TbFilter size={32} className="text-red-400" />,
      title: 'You Send 50 Applications, Hear Nothing',
      description: 'Your CV never reaches human eyes. ATS filters it out before anyone reads it.',
    },
    {
      icon: <TbCopy size={32} className="text-yellow-400" />,
      title: 'Same Resume, Every Job',
      description: 'You know you should tailor each CV, but who has time? So you send the same one everywhere.',
    },
    {
      icon: <TbTrack size={32} className="text-cyan-400" />,
      title: 'Where Did I Apply Again?',
      description: 'Spreadsheets, notes, bookmarks — you lose track of what you sent where and when to follow up.',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-white">Sound </span>
            <span className="gradient-text">Familiar?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((problem) => (
            <div key={problem.title} className="glass-card p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-dark-primary/60 flex items-center justify-center mx-auto mb-4">
                {problem.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{problem.title}</h3>
              <p className="text-sm text-gray-400">{problem.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-xl text-gray-300">There&apos;s a better way. ↓</p>
        </div>
      </div>
    </section>
  )
}