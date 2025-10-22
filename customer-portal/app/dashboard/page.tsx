'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/layout/DashboardLayout'
import {
  TrendingUp,
  TrendingDown,
  Star,
  MessageSquare,
  FileText,
  Clock,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  Eye
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('auth_token')
    if (!token) {
      router.push('/auth/login')
      return
    }
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  // Demo data
  const stats = {
    totalReviews: 47,
    reviewsThisMonth: 12,
    reviewsChange: 15.3,
    avgRating: 4.8,
    ratingChange: 2.1,
    responsesThisMonth: 47,
    responseRate: 100,
    avgResponseTime: '8.2 hours',
    responseTimeChange: -23.5,
    postsThisMonth: 12,
    postsChange: 9.1,
    profileViews: 1847,
    viewsChange: 34.2,
  }

  const recentReviews = [
    {
      id: 1,
      author: 'Sarah Johnson',
      rating: 5,
      text: 'Excellent service! The technician was professional and fixed our AC unit quickly.',
      date: '2 hours ago',
      responded: true,
    },
    {
      id: 2,
      author: 'Mike Thompson',
      rating: 4,
      text: 'Good work overall. Arrived on time and got the job done.',
      date: '5 hours ago',
      responded: true,
    },
    {
      id: 3,
      author: 'Emily Davis',
      rating: 5,
      text: 'Best HVAC company in town! Highly recommend for any heating or cooling needs.',
      date: '1 day ago',
      responded: true,
    },
  ]

  const recentPosts = [
    {
      id: 1,
      title: 'Winter HVAC Maintenance Tips',
      date: '2 days ago',
      status: 'published',
      views: 234,
    },
    {
      id: 2,
      title: 'Holiday Hours Announcement',
      date: '5 days ago',
      status: 'published',
      views: 189,
    },
    {
      id: 3,
      title: 'New Service Area Expansion',
      date: '1 week ago',
      status: 'published',
      views: 456,
    },
  ]

  const alerts = [
    {
      id: 1,
      type: 'success',
      message: 'All systems operational - 100% automation success rate this week',
      time: '1 hour ago',
    },
    {
      id: 2,
      type: 'info',
      message: 'Monthly performance report will be ready in 2 days',
      time: '3 hours ago',
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your GBP performance overview.</p>
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex items-start gap-3 p-4 rounded-lg border ${
                  alert.type === 'success'
                    ? 'bg-success-50 border-success-200 text-success-800'
                    : 'bg-primary-50 border-primary-200 text-primary-800'
                }`}
              >
                {alert.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs mt-1 opacity-75">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Reviews */}
          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>{stats.reviewsChange}%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.totalReviews}</div>
            <div className="text-sm text-gray-600">Total Reviews</div>
            <div className="text-xs text-gray-500 mt-2">{stats.reviewsThisMonth} this month</div>
          </div>

          {/* Average Rating */}
          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-warning-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-warning-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>{stats.ratingChange}%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.avgRating}/5.0</div>
            <div className="text-sm text-gray-600">Average Rating</div>
            <div className="flex items-center mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= Math.floor(stats.avgRating)
                      ? 'text-warning-500 fill-warning-500'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Response Time */}
          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-success-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingDown className="w-4 h-4" />
                <span>{Math.abs(stats.responseTimeChange)}%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.avgResponseTime}</div>
            <div className="text-sm text-gray-600">Avg Response Time</div>
            <div className="text-xs text-gray-500 mt-2">{stats.responseRate}% response rate</div>
          </div>

          {/* Profile Views */}
          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>{stats.viewsChange}%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stats.profileViews.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Profile Views</div>
            <div className="text-xs text-gray-500 mt-2">Last 30 days</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Reviews */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Reviews</h2>
              <Link href="/dashboard/reviews" className="text-primary-600 hover:text-primary-700 text-sm font-semibold flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {recentReviews.map((review) => (
                <div key={review.id} className="border-b border-gray-200 last:border-0 pb-4 last:pb-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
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
                    {review.responded && (
                      <span className="badge badge-success text-xs">Responded</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{review.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Posts */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Posts</h2>
              <Link href="/dashboard/posts" className="text-primary-600 hover:text-primary-700 text-sm font-semibold flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {recentPosts.map((post) => (
                <div key={post.id} className="border-b border-gray-200 last:border-0 pb-4 last:pb-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{post.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                    </div>
                    <span className="badge badge-success text-xs ml-2">{post.status}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Eye className="w-4 h-4" />
                    <span>{post.views} views</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              href="/reports"
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all"
            >
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">View Reports</p>
                <p className="text-xs text-gray-600">Performance analytics</p>
              </div>
            </Link>

            <Link
              href="/account"
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all"
            >
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Manage Settings</p>
                <p className="text-xs text-gray-600">Account preferences</p>
              </div>
            </Link>

            <Link
              href="/support"
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all"
            >
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Contact Support</p>
                <p className="text-xs text-gray-600">Get help anytime</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
