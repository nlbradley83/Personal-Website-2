import Link from 'next/link'
import { ArrowRight, BarChart3, Clock, MessageSquare, Star, Zap } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Novulty EngageHub</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Link href="#features" className="text-gray-600 hover:text-primary-600 transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-gray-600 hover:text-primary-600 transition-colors">
              Pricing
            </Link>
            <Link href="/support" className="text-gray-600 hover:text-primary-600 transition-colors">
              Support
            </Link>
          </nav>
          <div className="flex gap-3">
            <Link href="/auth/login" className="text-primary-600 hover:text-primary-700 font-semibold">
              Login
            </Link>
            <Link href="/onboarding" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Automated Google Business Profile Management
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Set it and forget it. We handle your reviews, posts, and reputation management
            automatically while you focus on serving customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/onboarding" className="btn-primary text-lg px-8 py-3 inline-flex items-center justify-center gap-2">
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#features" className="btn-secondary text-lg px-8 py-3">
              Learn More
            </Link>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            30-day money-back guarantee • No credit card required for trial
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">90%+</div>
            <div className="text-gray-600">Automation Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">&lt;24hrs</div>
            <div className="text-gray-600">Average Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">23%</div>
            <div className="text-gray-600">Conversion Increase</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">$149</div>
            <div className="text-gray-600">Starting at per month</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Everything You Need, Fully Automated</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Unlimited Review Responses</h3>
            <p className="text-gray-600">
              AI-powered responses to every review within your SLA. Professional, on-brand,
              and tailored to your business archetype.
            </p>
          </div>

          <div className="card">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
              <Star className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Systematic Content Publishing</h3>
            <p className="text-gray-600">
              Regular posts showcasing your services, seasonal offers, and expertise.
              Keeps your profile fresh and engaging.
            </p>
          </div>

          <div className="card">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Profile Optimization</h3>
            <p className="text-gray-600">
              Automatic holiday hours updates, service descriptions, and business
              information management.
            </p>
          </div>

          <div className="card">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Performance Analytics</h3>
            <p className="text-gray-600">
              Track reviews, responses, profile views, and engagement metrics.
              Monthly reports delivered to your inbox.
            </p>
          </div>

          <div className="card">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Zero Time Required</h3>
            <p className="text-gray-600">
              Set it and forget it. Our automation handles everything while you
              focus on serving customers.
            </p>
          </div>

          <div className="card">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Human Oversight</h3>
            <p className="text-gray-600">
              Partner-led quality audits and escalation handling ensure premium
              quality at scale.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-20 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          Choose the plan that fits your business. All plans include unlimited review
          responses and automated posting.
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Foundation Tier */}
          <div className="card hover:shadow-lg transition-shadow">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Foundation</h3>
              <div className="text-4xl font-bold text-primary-600 mb-2">$149</div>
              <div className="text-gray-600">per month</div>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Unlimited review responses</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Weekly GBP posts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Automated profile updates</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Monthly performance reports</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>48-hour response SLA</span>
              </li>
            </ul>
            <Link href="/onboarding?tier=foundation" className="btn-primary w-full text-center">
              Get Started
            </Link>
          </div>

          {/* Professional Tier */}
          <div className="card hover:shadow-lg transition-shadow border-2 border-primary-500 relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
              Most Popular
            </div>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Professional</h3>
              <div className="text-4xl font-bold text-primary-600 mb-2">$249</div>
              <div className="text-gray-600">per month</div>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Everything in Foundation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Bi-weekly performance reports</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Advanced analytics dashboard</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>24-hour response SLA</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Priority support</span>
              </li>
            </ul>
            <Link href="/onboarding?tier=professional" className="btn-primary w-full text-center">
              Get Started
            </Link>
          </div>

          {/* Enterprise Tier */}
          <div className="card hover:shadow-lg transition-shadow">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
              <div className="text-4xl font-bold text-primary-600 mb-2">$349</div>
              <div className="text-gray-600">per month</div>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Everything in Professional</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Weekly performance reports</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Multi-location support</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>8-hour response SLA</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success-600 mt-1">✓</span>
                <span>Quarterly business reviews</span>
              </li>
            </ul>
            <Link href="/onboarding?tier=enterprise" className="btn-primary w-full text-center">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Automate Your GBP?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Join hundreds of local businesses saving time and building reputation.
          </p>
          <Link href="/onboarding" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg inline-flex items-center gap-2 transition-colors">
            Start Your Free Trial <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-gray-900">Novulty</span>
              </div>
              <p className="text-gray-600 text-sm">
                Automated GBP management for local service businesses.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><Link href="#features" className="hover:text-primary-600">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-primary-600">Pricing</Link></li>
                <li><Link href="/support" className="hover:text-primary-600">Support</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><Link href="/about" className="hover:text-primary-600">About</Link></li>
                <li><Link href="/contact" className="hover:text-primary-600">Contact</Link></li>
                <li><Link href="/privacy" className="hover:text-primary-600">Privacy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><a href="mailto:support@novulty.com" className="hover:text-primary-600">support@novulty.com</a></li>
                <li><a href="tel:+1234567890" className="hover:text-primary-600">(123) 456-7890</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-gray-600 text-sm">
            <p>&copy; {new Date().getFullYear()} Novulty Branding and Marketing. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
