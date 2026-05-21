import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import {
  BookOpen,
  Video,
  BarChart2,
  Users,
  Globe,
  Award,
  ArrowRight,
  Star,
  CheckCircle,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const featuredCourses = [
  {
    category: 'Technology',
    title: 'Full-Stack Web Development',
    lessons: 48,
    students: '12,400',
    rating: 4.9,
    level: 'Beginner → Advanced',
    color: 'bg-indigo-50 border-indigo-200',
    badge: 'bg-indigo-100 text-indigo-700',
  },
  {
    category: 'Business',
    title: 'Digital Marketing Mastery',
    lessons: 32,
    students: '8,700',
    rating: 4.8,
    level: 'Beginner',
    color: 'bg-rose-50 border-rose-200',
    badge: 'bg-rose-100 text-rose-700',
  },
  {
    category: 'Design',
    title: 'UI/UX Design Fundamentals',
    lessons: 36,
    students: '10,100',
    rating: 4.9,
    level: 'Intermediate',
    color: 'bg-amber-50 border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
  },
  {
    category: 'Data Science',
    title: 'Python for Data Analysis',
    lessons: 54,
    students: '15,300',
    rating: 4.7,
    level: 'Intermediate',
    color: 'bg-emerald-50 border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-700',
  },
]

function Home() {
  return (
    <div className="min-h-screen text-gray-800">
      {/* Hero */}
      <section className="py-24 px-4 bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            🎓 Learning made for everyone
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 text-gray-900 leading-tight">
            Education meets{' '}
            <span className="text-indigo-600">innovation</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-gray-600 leading-relaxed">
            High-quality courses, interactive lessons, and practical experiences
            designed to help you gain valuable knowledge and skills — from
            anywhere in the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-md"
            >
              Start Learning Free <ArrowRight size={18} />
            </a>
            <a
              href="#courses"
              className="px-8 py-3.5 border-2 border-gray-200 font-semibold rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-colors"
            >
              Browse Courses
            </a>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <span className="flex items-center gap-1.5"><CheckCircle size={16} className="text-indigo-500" /> 500+ expert-led courses</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={16} className="text-indigo-500" /> 200,000+ active learners</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={16} className="text-indigo-500" /> Learn at your own pace</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 border-t">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Everything you need to succeed
          </h2>
          <p className="text-center mb-14 max-w-xl mx-auto text-gray-500">
            Our platform is built to make learning simple, flexible, and
            accessible — whether you're a student, professional, or lifelong
            learner.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Video size={26} className="text-indigo-600" />}
              title="Interactive Video Lessons"
              description="Watch high-definition video lectures with built-in quizzes, bookmarks, and speed controls to match your learning pace."
            />
            <FeatureCard
              icon={<BarChart2 size={26} className="text-indigo-600" />}
              title="Progress Tracking"
              description="Monitor your learning journey with detailed dashboards, streaks, and completion certificates for every course."
            />
            <FeatureCard
              icon={<Users size={26} className="text-indigo-600" />}
              title="Peer Learning Community"
              description="Connect with fellow learners, participate in discussion forums, and collaborate on real-world projects."
            />
            <FeatureCard
              icon={<Globe size={26} className="text-indigo-600" />}
              title="Learn Anywhere, Anytime"
              description="Access all content offline on mobile, tablet, or desktop. Your progress syncs automatically across all devices."
            />
            <FeatureCard
              icon={<Award size={26} className="text-indigo-600" />}
              title="Verified Certificates"
              description="Earn industry-recognized certificates upon completion. Share them directly on LinkedIn or your resume."
            />
            <FeatureCard
              icon={<BookOpen size={26} className="text-indigo-600" />}
              title="Expert Instructors"
              description="Learn from vetted professionals and academics with real-world expertise in their fields."
            />
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section id="courses" className="py-20 px-4 bg-gray-50 border-t">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Popular courses
          </h2>
          <p className="text-center mb-14 max-w-xl mx-auto text-gray-500">
            Explore top-rated courses across technology, business, design, and more.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.title} {...course} />
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:underline"
            >
              View all 500+ courses <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 px-4 border-t">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-10 text-gray-900">
            Trusted by learners worldwide
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Stat value="200,000+" label="Active Learners" />
            <Stat value="500+" label="Expert Courses" />
            <Stat value="95%" label="Completion Satisfaction" />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-gray-50 border-t">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Simple, transparent pricing
          </h2>
          <p className="text-center mb-14 max-w-xl mx-auto text-gray-500">
            Start for free. Upgrade when you're ready to unlock your full
            learning potential. No hidden fees.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <PricingCard
              name="Free"
              price="$0"
              period="forever"
              description="For curious learners just getting started."
              features={[
                'Access to 50+ free courses',
                'Progress tracking',
                'Community forum access',
                'Mobile & desktop access',
              ]}
            />
            <PricingCard
              name="Pro Learner"
              price="$19"
              period="/month"
              description="For committed learners who want the full experience."
              features={[
                'Unlimited course access',
                'Verified certificates',
                'Offline downloads',
                'Priority support',
                'Live Q&A sessions',
              ]}
              highlighted
            />
            <PricingCard
              name="Institution"
              price="Custom"
              period=""
              description="For schools, companies, and teams."
              features={[
                'Unlimited seats',
                'Custom learning paths',
                'Admin analytics dashboard',
                'Dedicated account manager',
                'White-label option',
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-indigo-600 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start your learning journey today
          </h2>
          <p className="mb-8 text-indigo-100 text-lg">
            Join over 200,000 learners building real skills with LearnPath.
            Your first course is on us.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors shadow-md"
          >
            Get Started Free <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10 px-4 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <span className="font-bold text-indigo-600 text-base">LearnPath</span>
          <div className="flex gap-6">
            <a href="/#features" className="hover:text-gray-700">Features</a>
            <a href="/#courses" className="hover:text-gray-700">Courses</a>
            <a href="/#pricing" className="hover:text-gray-700">Pricing</a>
            <Link to="/faq" className="hover:text-gray-700">FAQ</Link>
          </div>
          <span>&copy; 2026 LearnPath. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="p-6 rounded-xl border bg-white hover:shadow-md transition-shadow">
      <div className="mb-4 w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-500 leading-relaxed text-sm">{description}</p>
    </div>
  )
}

function CourseCard({
  category,
  title,
  lessons,
  students,
  rating,
  level,
  color,
  badge,
}: {
  category: string
  title: string
  lessons: number
  students: string
  rating: number
  level: string
  color: string
  badge: string
}) {
  return (
    <div className={`p-6 rounded-xl border-2 ${color} hover:shadow-md transition-shadow`}>
      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badge}`}>
        {category}
      </span>
      <h3 className="text-lg font-bold mt-3 mb-2 text-gray-900">{title}</h3>
      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-3">
        <span className="flex items-center gap-1">
          <BookOpen size={14} /> {lessons} lessons
        </span>
        <span className="flex items-center gap-1">
          <Users size={14} /> {students} students
        </span>
        <span className="flex items-center gap-1 text-amber-500 font-medium">
          <Star size={14} fill="currentColor" /> {rating}
        </span>
        <span className="text-xs bg-white/70 px-2 py-0.5 rounded-full border">
          {level}
        </span>
      </div>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-4xl font-black text-indigo-600">{value}</span>
      <span className="text-gray-500 font-medium">{label}</span>
    </div>
  )
}

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  highlighted,
}: {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  highlighted?: boolean
}) {
  return (
    <div
      className={`p-6 rounded-xl flex flex-col ${
        highlighted
          ? 'border-2 border-indigo-500 bg-indigo-600 text-white shadow-xl'
          : 'border bg-white'
      }`}
    >
      {highlighted && (
        <span className="text-xs font-bold bg-white text-indigo-600 px-3 py-1 rounded-full self-start mb-4">
          Most Popular
        </span>
      )}
      <h3 className={`text-lg font-semibold mb-1 ${highlighted ? 'text-white' : 'text-gray-900'}`}>
        {name}
      </h3>
      <div className="flex items-baseline gap-1 mb-1">
        <span className={`text-3xl font-black ${highlighted ? 'text-white' : 'text-gray-900'}`}>
          {price}
        </span>
        {period && (
          <span className={`text-sm ${highlighted ? 'text-indigo-200' : 'text-gray-400'}`}>
            {period}
          </span>
        )}
      </div>
      <p className={`text-sm mb-6 ${highlighted ? 'text-indigo-100' : 'text-gray-500'}`}>
        {description}
      </p>
      <ul className="space-y-2.5 text-sm flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <CheckCircle
              size={16}
              className={`mt-0.5 flex-shrink-0 ${highlighted ? 'text-indigo-200' : 'text-indigo-500'}`}
            />
            <span className={highlighted ? 'text-indigo-50' : 'text-gray-600'}>{f}</span>
          </li>
        ))}
      </ul>
      <button
        className={`mt-6 w-full py-2.5 rounded-xl font-semibold transition-colors ${
          highlighted
            ? 'bg-white text-indigo-600 hover:bg-indigo-50'
            : 'border-2 border-indigo-200 text-indigo-600 hover:bg-indigo-50'
        }`}
      >
        {price === 'Custom' ? 'Contact Us' : 'Get Started'}
      </button>
    </div>
  )
}
