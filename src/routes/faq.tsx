import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export const Route = createFileRoute('/faq')({
  component: FAQ,
})

const faqs = [
  {
    question: 'What is LearnPath?',
    answer:
      'LearnPath is an online learning platform that offers high-quality, expert-led courses across technology, business, design, data science, and more. Our mission is to make education simple, flexible, and accessible to everyone, regardless of their location or background.',
  },
  {
    question: 'How does the Free plan work?',
    answer:
      'The Free plan gives you lifetime access to over 50 introductory courses with no credit card required. You can track your progress, participate in community forums, and access content on any device. Upgrade to the Pro Learner plan at any time to unlock the full course library and earn verified certificates.',
  },
  {
    question: 'Can I learn at my own pace?',
    answer:
      'Absolutely. All courses on LearnPath are self-paced, meaning there are no deadlines or set class times. You can pause, rewind, and re-watch lessons as many times as you need. Your progress is automatically saved so you can pick up right where you left off.',
  },
  {
    question: 'Are the certificates recognized by employers?',
    answer:
      'Yes. Our completion certificates are industry-recognized and can be shared directly to LinkedIn or downloaded as a PDF. Many of our institutional partners also accept LearnPath certificates as part of professional development programs.',
  },
  {
    question: 'What devices can I use to learn?',
    answer:
      'LearnPath works on any modern browser, including on desktop, tablet, and mobile. Pro Learner subscribers can also download course content for offline viewing through the LearnPath mobile app, available on iOS and Android.',
  },
  {
    question: 'Who are the instructors?',
    answer:
      'All instructors on LearnPath are vetted experts with proven professional or academic experience in their subject area. Instructors must pass a quality review before publishing a course, and learner feedback is continuously monitored to maintain high teaching standards.',
  },
  {
    question: 'How do I get support if I have a question?',
    answer:
      'Free plan members have access to our community forum, where you can ask questions and get help from fellow learners. Pro Learner subscribers receive priority email support with a 48-hour response guarantee. Institution plan customers receive a dedicated account manager.',
  },
  {
    question: 'Can I get a refund?',
    answer:
      'Yes. If you are not satisfied with your Pro Learner subscription within the first 14 days, you can request a full refund — no questions asked. Simply reach out to our support team and we will process it promptly.',
  },
  {
    question: 'Do you offer group or institutional plans?',
    answer:
      'Yes. Our Institution plan is designed for schools, companies, and teams of any size. It includes unlimited seats, a custom admin dashboard for tracking team progress, curated learning paths, and optional white-label branding. Contact our team to discuss a plan tailored to your organization.',
  },
]

function FAQ() {
  return (
    <div className="min-h-screen py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
          Frequently Asked Questions
        </h1>
        <p className="text-center mb-14 max-w-xl mx-auto text-gray-500">
          Got questions about learning with LearnPath? Find answers below. If
          you can't find what you're looking for, our support team is happy to
          help.
        </p>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Accordion key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
        <div className="mt-14 text-center p-8 bg-indigo-50 rounded-2xl">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Still have questions?</h2>
          <p className="text-gray-500 mb-4">
            Our team is here to help you make the most of your learning journey.
          </p>
          <a
            href="mailto:support@learnpath.com"
            className="inline-block px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  )
}

function Accordion({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-gray-900">{question}</span>
        <ChevronDown
          size={20}
          className={`text-gray-400 flex-shrink-0 ml-4 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t pt-4">
          {answer}
        </div>
      )}
    </div>
  )
}
