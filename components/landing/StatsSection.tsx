export default function StatsSection() {
  const stats = [
    { value: '50,000+', label: 'Resumes Tailored' },
    { value: '60s', label: 'AI Generation Time' },
    { value: '50+', label: 'Company Templates' },
    { value: '91%', label: 'ATS Pass Rate' },
  ]

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="glass-card p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold gradient-text">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}