'use client'

import { useState } from 'react'
import { TbChevronDown } from 'react-icons/tb'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'What makes this different from other resume builders?',
      answer: 'We don\'t just give templates. Our AI tailors your resume + cover letter specifically for each job description and company format, with ATS optimization built in.',
    },
    {
      question: 'How does the Application Kit work?',
      answer: 'Paste a job description, upload your CV, and our AI generates a tailored resume + matching cover letter in 60 seconds. Both are ATS-optimized and ready to send.',
    },
    {
      question: 'Are the CVs really ATS-friendly?',
      answer: 'Yes. We use simple formatting, proper section structure, and keyword optimization. Our AI also gives you an ATS score and suggestions for improvement.',
    },
    {
      question: 'Do you support Indian company formats?',
      answer: 'Absolutely. We have 50+ Indian company templates including Infosys, TCS, Wipro, Amazon India, JP Morgan, HDFC Bank, and many more.',
    },
    {
      question: 'Does the free plan expire?',
      answer: 'No. Free users get 1 resume generation to try the product. Paid plans like ₹99 Starter Pack never expire, and ₹499 Pro Monthly is valid for 30 days from purchase.',
    },
    {
      question: 'How do credits work?',
      answer: 'Each resume or cover letter generation uses 1 credit. Pro users get unlimited credits during their subscription. Starter Pack gives 5 credits that never expire.',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Frequently Asked Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-card overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-5 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-white">{faq.question}</span>
                <TbChevronDown
                  size={20}
                  className={`text-gray-400 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5">
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}