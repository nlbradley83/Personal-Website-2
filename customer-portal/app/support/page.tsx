'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/layout/DashboardLayout'
import {
  MessageSquare,
  Mail,
  Phone,
  Book,
  HelpCircle,
  Send,
  Clock,
  CheckCircle,
  Sparkles
} from 'lucide-react'

export default function SupportPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    priority: 'normal',
  })

  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (!token) {
      router.push('/auth/login')
      return
    }
    setLoading(false)
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setMessage(null)

    try {
      // TODO: Implement actual API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      setMessage({ type: 'success', text: 'Your message has been sent! We\'ll respond within 24 hours.' })
      setFormData({ subject: '', message: '', priority: 'normal' })
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to send message. Please try again.' })
    } finally {
      setSending(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </DashboardLayout>
    )
  }

  const faqs = [
    {
      question: 'How quickly will you respond to reviews?',
      answer: 'Response times depend on your plan: Foundation (48 hours), Professional (24 hours), Enterprise (8 hours). Most responses are delivered much faster through our AI automation.',
    },
    {
      question: 'Can I review content before it\'s published?',
      answer: 'Our service operates on an automated publishing model for efficiency. However, you have a 24-hour window to request changes, and we conduct regular quality audits to ensure brand consistency.',
    },
    {
      question: 'What if I receive a negative review?',
      answer: 'Negative reviews are automatically escalated to our team for human review and response. We ensure sensitive situations are handled with care and professionalism.',
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes, you can cancel anytime. We offer a 30-day money-back guarantee, and there are no long-term contracts required.',
    },
    {
      question: 'Do you support multiple locations?',
      answer: 'Yes! The Enterprise plan includes multi-location support. Contact us for custom pricing if you have 3+ locations.',
    },
    {
      question: 'How do I update my business hours?',
      answer: 'You can update business hours through your account settings, or contact support and we\'ll update them for you.',
    },
  ]

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'support@novulty.com',
      detail: 'Response within 24 hours',
      color: 'primary',
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: '(555) 123-4567',
      detail: 'Mon-Fri, 9AM-5PM EST',
      color: 'success',
    },
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Available for Enterprise',
      detail: 'Instant assistance',
      color: 'warning',
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Support Center</h1>
          <p className="text-gray-600 mt-2">Get help and find answers to your questions</p>
        </div>

        {/* Quick Contact Methods */}
        <div className="grid md:grid-cols-3 gap-6">
          {contactMethods.map((method) => {
            const Icon = method.icon
            return (
              <div key={method.title} className="card hover:shadow-lg transition-shadow">
                <div className={`w-12 h-12 bg-${method.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 text-${method.color}-600`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-primary-600 font-semibold mb-1">{method.description}</p>
                <p className="text-sm text-gray-600">{method.detail}</p>
              </div>
            )
          })}
        </div>

        {/* Current Subscription SLA */}
        <div className="card bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Your Support Priority</h3>
              <p className="text-gray-700 mb-3">
                As a <span className="font-semibold">Professional</span> tier customer, you have priority support with:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success-600" />
                  <span className="text-sm text-gray-700">24-hour email response</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success-600" />
                  <span className="text-sm text-gray-700">Priority ticket queue</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success-600" />
                  <span className="text-sm text-gray-700">Dedicated support team</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success-600" />
                  <span className="text-sm text-gray-700">Bi-weekly check-ins</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <MessageSquare className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Send us a message</h2>
            </div>

            {message && (
              <div
                className={`flex items-start gap-3 p-4 rounded-lg border mb-6 ${
                  message.type === 'success'
                    ? 'bg-success-50 border-success-200 text-success-800'
                    : 'bg-danger-50 border-danger-200 text-danger-800'
                }`}
              >
                {message.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                ) : (
                  <HelpCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                )}
                <p className="text-sm font-medium">{message.text}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  placeholder="What can we help you with?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  className="input-field"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                >
                  <option value="low">Low - General question</option>
                  <option value="normal">Normal - Need assistance</option>
                  <option value="high">High - Urgent issue</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  className="input-field resize-none"
                  placeholder="Tell us more about your question or issue..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn-primary w-full inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* FAQs */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <Book className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
                >
                  <summary className="flex items-start gap-3 cursor-pointer list-none">
                    <HelpCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{faq.question}</p>
                    </div>
                    <svg
                      className="w-5 h-5 text-gray-600 transition-transform group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="mt-3 pl-8 text-sm text-gray-600">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Helpful Resources</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <a
              href="#"
              className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all"
            >
              <Book className="w-5 h-5 text-primary-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-gray-900">Knowledge Base</p>
                <p className="text-sm text-gray-600 mt-1">Browse our documentation</p>
              </div>
            </a>

            <a
              href="#"
              className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all"
            >
              <Clock className="w-5 h-5 text-primary-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-gray-900">Service Status</p>
                <p className="text-sm text-gray-600 mt-1">Check system status</p>
              </div>
            </a>

            <a
              href="#"
              className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all"
            >
              <MessageSquare className="w-5 h-5 text-primary-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-gray-900">Community Forum</p>
                <p className="text-sm text-gray-600 mt-1">Connect with other users</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
