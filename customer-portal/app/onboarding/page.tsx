'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Building,
  MapPin,
  Phone,
  Globe,
  Zap,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Target,
  Users
} from 'lucide-react'

export default function OnboardingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedTier = searchParams?.get('tier') || 'professional'

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    // Step 1: Business Information
    businessName: '',
    industry: 'hvac',
    phone: '',
    website: '',
    address: '',
    city: '',
    state: '',
    zip: '',

    // Step 2: Business Archetype
    archetype: 'overwhelmed_operator',

    // Step 3: GBP Details
    gbpUrl: '',
    reviewVolume: 'low',
    currentRating: '4.5',

    // Step 4: Service Preferences
    tier: selectedTier,
    postingFrequency: 'weekly',
    contentFocus: ['services', 'seasonal'],
  })

  const archetypes = [
    {
      id: 'overwhelmed_operator',
      name: 'Overwhelmed Operator',
      description: 'You work 60+ hours/week and need full automation',
      icon: Clock,
    },
    {
      id: 'roi_maximizer',
      name: 'ROI Maximizer',
      description: 'Data-driven and growth-oriented',
      icon: Target,
    },
    {
      id: 'strategic_scaler',
      name: 'Strategic Scaler',
      description: 'Multi-location owner focused on expansion',
      icon: Users,
    },
  ]

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
      window.scrollTo(0, 0)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
      window.scrollTo(0, 0)
    }
  }

  const handleSubmit = async () => {
    setLoading(true)

    try {
      // TODO: Implement actual API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Store onboarding completion
      localStorage.setItem('onboarding_complete', 'true')
      localStorage.setItem('business_name', formData.businessName)

      router.push('/dashboard?welcome=true')
    } catch (err) {
      console.error('Onboarding error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Novulty EngageHub</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center flex-1 last:flex-none">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      s === step
                        ? 'bg-primary-600 text-white'
                        : s < step
                        ? 'bg-success-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {s < step ? <CheckCircle className="w-6 h-6" /> : s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`flex-1 h-1 mx-2 ${
                        s < step ? 'bg-success-600' : 'bg-gray-200'
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Business Info</span>
              <span>Archetype</span>
              <span>GBP Details</span>
              <span>Preferences</span>
            </div>
          </div>

          {/* Step Content */}
          <div className="card">
            {/* Step 1: Business Information */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Tell us about your business
                  </h2>
                  <p className="text-gray-600">
                    We'll use this information to optimize your GBP management
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Name *
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      className="input-field pl-10"
                      placeholder="ACME HVAC Services"
                      value={formData.businessName}
                      onChange={(e) =>
                        setFormData({ ...formData, businessName: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry *
                  </label>
                  <select
                    className="input-field"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  >
                    <option value="hvac">HVAC</option>
                    <option value="plumbing">Plumbing</option>
                    <option value="electrical">Electrical</option>
                    <option value="roofing">Roofing</option>
                    <option value="landscaping">Landscaping</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        required
                        className="input-field pl-10"
                        placeholder="(555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Website (optional)
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="url"
                        className="input-field pl-10"
                        placeholder="www.yoursite.com"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Street Address *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      className="input-field pl-10"
                      placeholder="123 Main Street"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      className="input-field"
                      placeholder="Lawrenceville"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      className="input-field"
                      placeholder="GA"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      required
                      className="input-field"
                      placeholder="30043"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Business Archetype */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    What best describes you?
                  </h2>
                  <p className="text-gray-600">
                    This helps us tailor content and communication to your business style
                  </p>
                </div>

                <div className="space-y-4">
                  {archetypes.map((archetype) => {
                    const Icon = archetype.icon
                    return (
                      <label
                        key={archetype.id}
                        className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.archetype === archetype.id
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="archetype"
                          value={archetype.id}
                          checked={formData.archetype === archetype.id}
                          onChange={(e) =>
                            setFormData({ ...formData, archetype: e.target.value })
                          }
                          className="mt-1"
                        />
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{archetype.name}</p>
                          <p className="text-sm text-gray-600 mt-1">{archetype.description}</p>
                        </div>
                      </label>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 3: GBP Details */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Connect your Google Business Profile
                  </h2>
                  <p className="text-gray-600">
                    We'll use this to set up automated management
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Google Business Profile URL
                  </label>
                  <input
                    type="url"
                    className="input-field"
                    placeholder="https://g.page/your-business"
                    value={formData.gbpUrl}
                    onChange={(e) => setFormData({ ...formData, gbpUrl: e.target.value })}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Find this by searching for your business on Google Maps
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Average Monthly Review Volume
                  </label>
                  <select
                    className="input-field"
                    value={formData.reviewVolume}
                    onChange={(e) => setFormData({ ...formData, reviewVolume: e.target.value })}
                  >
                    <option value="low">0-10 reviews/month</option>
                    <option value="medium">10-30 reviews/month</option>
                    <option value="high">30+ reviews/month</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Average Rating
                  </label>
                  <select
                    className="input-field"
                    value={formData.currentRating}
                    onChange={(e) => setFormData({ ...formData, currentRating: e.target.value })}
                  >
                    <option value="5.0">5.0 stars</option>
                    <option value="4.5">4.5 stars</option>
                    <option value="4.0">4.0 stars</option>
                    <option value="3.5">3.5 stars</option>
                    <option value="3.0">3.0 or below</option>
                    <option value="none">No reviews yet</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 4: Service Preferences */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Finalize your preferences
                  </h2>
                  <p className="text-gray-600">
                    Choose your plan and content preferences
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Your Plan
                  </label>
                  <div className="space-y-3">
                    {[
                      {
                        id: 'foundation',
                        name: 'Foundation',
                        price: 149,
                        features: ['Unlimited reviews', 'Weekly posts', '48hr SLA'],
                      },
                      {
                        id: 'professional',
                        name: 'Professional',
                        price: 249,
                        features: ['Everything in Foundation', 'Bi-weekly reports', '24hr SLA'],
                      },
                      {
                        id: 'enterprise',
                        name: 'Enterprise',
                        price: 349,
                        features: ['Everything in Pro', 'Weekly reports', '8hr SLA'],
                      },
                    ].map((tier) => (
                      <label
                        key={tier.id}
                        className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.tier === tier.id
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <input
                            type="radio"
                            name="tier"
                            value={tier.id}
                            checked={formData.tier === tier.id}
                            onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                          />
                          <div>
                            <p className="font-semibold text-gray-900">{tier.name}</p>
                            <p className="text-sm text-gray-600 mt-1">
                              {tier.features.join(' • ')}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary-600">${tier.price}</p>
                          <p className="text-xs text-gray-600">per month</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Posting Frequency
                  </label>
                  <select
                    className="input-field"
                    value={formData.postingFrequency}
                    onChange={(e) =>
                      setFormData({ ...formData, postingFrequency: e.target.value })
                    }
                  >
                    <option value="weekly">Weekly (Recommended)</option>
                    <option value="biweekly">Bi-weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>

                <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-primary-900 mb-2">
                        30-Day Money-Back Guarantee
                      </p>
                      <p className="text-sm text-primary-700">
                        Try Novulty risk-free. If you're not satisfied within the first 30 days,
                        we'll refund your payment in full.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200 mt-8">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              {step < 4 ? (
                <button onClick={handleNext} className="btn-primary inline-flex items-center gap-2">
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="btn-primary inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Setting up...' : 'Complete Setup'}
                  {!loading && <CheckCircle className="w-4 h-4" />}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
