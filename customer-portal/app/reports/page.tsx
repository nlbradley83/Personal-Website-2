'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/layout/DashboardLayout'
import {
  Download,
  Calendar,
  TrendingUp,
  Star,
  MessageSquare,
  Clock,
  Eye,
  FileText
} from 'lucide-react'

export default function ReportsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30d')

  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (!token) {
      router.push('/auth/login')
      return
    }
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </DashboardLayout>
    )
  }

  // Demo data
  const monthlyData = {
    reviewsReceived: [8, 12, 15, 11, 14, 9, 12],
    avgRating: [4.6, 4.7, 4.8, 4.7, 4.8, 4.8, 4.8],
    responseTime: [12, 10, 9, 8, 7, 8, 8],
    profileViews: [1200, 1400, 1650, 1580, 1720, 1800, 1847],
    weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7']
  }

  const reports = [
    {
      id: 1,
      name: 'December 2024 Performance Report',
      date: 'January 1, 2025',
      type: 'monthly',
      size: '2.4 MB',
    },
    {
      id: 2,
      name: 'November 2024 Performance Report',
      date: 'December 1, 2024',
      type: 'monthly',
      size: '2.1 MB',
    },
    {
      id: 3,
      name: 'October 2024 Performance Report',
      date: 'November 1, 2024',
      type: 'monthly',
      size: '1.9 MB',
    },
  ]

  const topReviews = [
    {
      author: 'Sarah Johnson',
      rating: 5,
      text: 'Excellent service! The technician was professional and fixed our AC unit quickly.',
      date: 'Dec 20, 2024',
      impact: 'High engagement',
    },
    {
      author: 'Emily Davis',
      rating: 5,
      text: 'Best HVAC company in town! Highly recommend for any heating or cooling needs.',
      date: 'Dec 18, 2024',
      impact: 'High engagement',
    },
    {
      author: 'Robert Williams',
      rating: 5,
      text: 'Outstanding customer service and quality work. Will definitely use again.',
      date: 'Dec 15, 2024',
      impact: 'Medium engagement',
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Performance Reports</h1>
            <p className="text-gray-600 mt-2">Detailed analytics and insights for your GBP</p>
          </div>
          <button className="btn-primary inline-flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-gray-600" />
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input-field w-auto"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="12m">Last 12 months</option>
          </select>
        </div>

        {/* Key Metrics Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>15.3%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">12</div>
            <div className="text-sm text-gray-600">Reviews This Month</div>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-warning-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-warning-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>2.1%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">4.8/5.0</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-success-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>23.5%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">8.2 hrs</div>
            <div className="text-sm text-gray-600">Avg Response Time</div>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>34.2%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">1,847</div>
            <div className="text-sm text-gray-600">Profile Views</div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Reviews Trend */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Reviews Trend</h2>
            <div className="space-y-4">
              {monthlyData.weeks.map((week, index) => (
                <div key={week}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{week}</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {monthlyData.reviewsReceived[index]} reviews
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${(monthlyData.reviewsReceived[index] / 15) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rating Trend */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Average Rating Trend</h2>
            <div className="space-y-4">
              {monthlyData.weeks.map((week, index) => (
                <div key={week}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{week}</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {monthlyData.avgRating[index]}/5.0
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-warning-500 h-2 rounded-full"
                      style={{ width: `${(monthlyData.avgRating[index] / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Response Time Trend */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Response Time Trend</h2>
            <div className="space-y-4">
              {monthlyData.weeks.map((week, index) => (
                <div key={week}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{week}</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {monthlyData.responseTime[index]} hours
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-success-600 h-2 rounded-full"
                      style={{ width: `${100 - (monthlyData.responseTime[index] / 24) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Views Trend */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Views Trend</h2>
            <div className="space-y-4">
              {monthlyData.weeks.map((week, index) => (
                <div key={week}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{week}</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {monthlyData.profileViews[index].toLocaleString()} views
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${(monthlyData.profileViews[index] / 2000) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Performing Reviews */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Top Performing Reviews</h2>
          <div className="space-y-4">
            {topReviews.map((review, index) => (
              <div key={index} className="border-b border-gray-200 last:border-0 pb-4 last:pb-0">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{review.author}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3 h-3 ${
                              star <= review.rating
                                ? 'text-warning-500 fill-warning-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">{review.date}</span>
                    </div>
                  </div>
                  <span className="badge badge-info text-xs ml-2">{review.impact}</span>
                </div>
                <p className="text-sm text-gray-600">{review.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Downloaded Reports */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Previous Reports</h2>
          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{report.name}</p>
                    <p className="text-sm text-gray-600">{report.date} • {report.size}</p>
                  </div>
                </div>
                <button className="btn-secondary inline-flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
