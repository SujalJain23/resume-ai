export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "I went from zero callbacks to 3 interviews in one week. The Application Kit is a game-changer.",
      author: "Rahul M.",
      role: "Software Engineer",
      avatar: "R",
    },
    {
      quote: "Finally, a tool that actually tailors my CV for each job instead of just offering templates.",
      author: "Priya S.",
      role: "Marketing Manager",
      avatar: "P",
    },
    {
      quote: "The job tracker alone is worth it. I actually know where all my applications stand now.",
      author: "Arjun K.",
      role: "Business Analyst",
      avatar: "A",
    },
    {
      quote: "Applied to 30 jobs in one weekend using the Application Kit. Got 5 interviews. This tool pays for itself.",
      author: "Sneha T.",
      role: "Product Manager",
      avatar: "S",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Loved by Job Seekers</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl font-bold text-yellow-400">4.9/5</span>
            <span className="text-gray-400">based on user reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.author} className="glass-card p-6">
              <p className="text-gray-300 mb-6 italic">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}