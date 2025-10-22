'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Users,
  TrendingUp,
  DollarSign,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3
} from 'lucide-react'

export default function AdminDashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check admin authentication
    const token = localStorage.getItem('auth_token')
    const isAdmin = localStorage.getItem('user_role') === 'admin'

    if (!token || !isAdmin) {
      router.push('/dashboard')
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

  // Demo admin data
  const stats = {
    totalClients: 47,
    activeClients: 45,
    churnedThisMonth: 2,
    mrr: 10200,
    mrrGrowth: 18.5,
    avgResponseTime: '6.4 hours',
    automationSuccessRate: 92.4,
    systemHealth: 'Operational',
  }

  const recentClients = [
    {
      id: 1,
      name: 'ACME HVAC Services',
      tier: 'Professional',
      status: 'active',
      joined: '2 days ago',
      mrr: 249,
    },
    {
      id: 2,
      name: 'Best Plumbing Co',
      tier: 'Foundation',
      status: 'active',
      joined: '5 days ago',
      mrr: 149,
    },
    {
      id: 3,
      name: 'Elite Roofing',
      tier: 'Enterprise',
      status: 'active',
      joined: '1 week ago',
      mrr: 349,
    },
  ]

  const alerts = [
    {
      id: 1,
      type: 'warning',
      client: 'ABC Electrical',
      message: 'Automation failure detected - manual review required',
      time: '15 minutes ago',
    },
    {
      id: 2,
      type: 'info',
      client: 'XYZ Landscaping',
      message: 'Client requested content review',
      time: '1 hour ago',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Novulty EngageHub Operations Center</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-2 bg-success-50 text-success-700 rounded-lg">
                <div className="w-2 h-2 bg-success-600 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold">{stats.systemHealth}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>+8</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.totalClients}</div>
            <div className="text-sm text-gray-600">Total Clients</div>
            <div className="text-xs text-gray-500 mt-2">{stats.activeClients} active</div>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-success-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>{stats.mrrGrowth}%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">${stats.mrr.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Monthly Recurring Revenue</div>
            <div className="text-xs text-gray-500 mt-2">${(stats.mrr * 12).toLocaleString()} ARR</div>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <CheckCircle className="w-4 h-4" />
                <span>Good</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.automationSuccessRate}%</div>
            <div className="text-sm text-gray-600">Automation Success</div>
            <div className="text-xs text-gray-500 mt-2">Target: 92%+</div>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-success-600" />
              </div>
              <div className="flex items-center gap-1 text-success-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>-18%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.avgResponseTime}</div>
            <div className="text-sm text-gray-600">Avg Response Time</div>
            <div className="text-xs text-gray-500 mt-2">All clients</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Clients */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Clients</h2>
            <div className="space-y-4">
              {recentClients.map((client) => (
                <div key={client.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{client.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="badge badge-info text-xs">{client.tier}</span>
                      <span className="text-xs text-gray-500">{client.joined}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${client.mrr}/mo</p>
                    <span className="badge badge-success text-xs mt-1">{client.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts & Issues */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Active Alerts</h2>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-start gap-3 p-4 rounded-lg border ${
                    alert.type === 'warning'
                      ? 'bg-warning-50 border-warning-200'
                      : 'bg-primary-50 border-primary-200'
                  }`}
                >
                  <AlertTriangle
                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      alert.type === 'warning' ? 'text-warning-600' : 'text-primary-600'
                    }`}
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 text-sm">{alert.client}</p>
                    <p className="text-sm text-gray-700 mt-1">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-2">{alert.time}</p>
                  </div>
                  <button className="btn-secondary text-xs px-3 py-1">Review</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="card mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">System Performance</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">API Uptime</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-success-600">99.98%</p>
                <span className="badge badge-success text-xs">Excellent</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Workflow Executions</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-gray-900">2,847</p>
                <span className="text-sm text-gray-500">this month</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Error Rate</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-gray-900">0.8%</p>
                <span className="badge badge-success text-xs">Under target</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Client Satisfaction</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-gray-900">4.7/5.0</p>
                <span className="badge badge-success text-xs">High</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
