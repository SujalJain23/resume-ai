export default function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'Import Your CV',
      description: 'Upload or paste your existing CV. AI structures and parses it automatically.',
    },
    {
      number: '02',
      title: 'Paste a Job Listing',
      description: 'From LinkedIn, Naukri, or any job board — just paste the URL or full text.',
    },
    {
      number: '03',
      title: 'Get Your Application Kit',
      description: 'Tailored CV + matching cover letter, ready to send in 60 seconds.',
    },
  ]

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">How It Works</span>
          </h2>
          <p className="text-gray-400">Your 50th application takes 60 seconds, not 30 minutes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="glass-card p-8 h-full">
                <span className="text-5xl font-bold text-purple-500/30">{step.number}</span>
                <h3 className="text-xl font-semibold text-white mt-4 mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
              {step.number !== '03' && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}