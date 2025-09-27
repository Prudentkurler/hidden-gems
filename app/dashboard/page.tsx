'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { KPICard } from '@/components/dashboard/kpi-card';
import { PlayerCard } from '@/components/player/player-card';
import { 
  Users, 
  Eye, 
  MessageSquare, 
  Star, 
  TrendingUp,
  Calendar,
  Filter,
  Download,
  Plus
} from 'lucide-react';
import Link from 'next/link';

// Mock data for dashboard
const dashboardData = {
  kpis: {
    profile_views: 1247,
    scout_contacts: 18,
    shortlists: 34,
    video_plays: 892
  },
  recentActivity: [
    {
      id: 1,
      type: 'profile_view',
      message: 'Accra Lions FC viewed your profile',
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      type: 'contact',
      message: 'Samuel Osei (Scout) sent you a message',
      timestamp: '5 hours ago'
    },
    {
      id: 3,
      type: 'shortlist',
      message: 'You were shortlisted by Hearts of Oak',
      timestamp: '1 day ago'
    }
  ],
  upcomingEvents: [
    {
      id: 1,
      title: 'Talent Scout Day - Accra',
      date: '2024-02-15',
      location: 'Accra Sports Stadium',
      type: 'scouting'
    },
    {
      id: 2,
      title: 'Regional Championship',
      date: '2024-02-20',
      location: 'Kumasi',
      type: 'tournament'
    }
  ]
};

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState('30d');

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
            <p className="text-slate-600">Track your profile performance and scout activity</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-field-green focus:border-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* KPI Cards */}        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Profile Views"
            value={dashboardData.kpis.profile_views}
            icon={Eye}
            trend={{ value: 12.5, isPositive: true }}
          />
          <KPICard
            title="Scout Contacts"
            value={dashboardData.kpis.scout_contacts}
            icon={MessageSquare}
            trend={{ value: 8.2, isPositive: true }}
          />
          <KPICard
            title="Shortlisted"
            value={dashboardData.kpis.shortlists}
            icon={Star}
            trend={{ value: 2.1, isPositive: false }}
          />
          <KPICard
            title="Video Plays"
            value={dashboardData.kpis.video_plays}
            icon={TrendingUp}
            trend={{ value: 15.7, isPositive: true }}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance Chart */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Profile Performance</h2>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
              <div className="h-64 bg-slate-100 rounded-lg flex items-center justify-center">
                <p className="text-slate-500">Chart visualization would go here</p>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {dashboardData.recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-slate-50">
                    <div className={`w-3 h-3 rounded-full mt-2 ${
                      activity.type === 'contact' ? 'bg-field-green' :
                      activity.type === 'shortlist' ? 'bg-amber-500' :
                      'bg-trust-blue'
                    }`} />
                    <div className="flex-1">
                      <p className="text-slate-900">{activity.message}</p>
                      <p className="text-sm text-slate-500">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Activity
              </Button>
            </Card>

            {/* Quick Actions */}            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <Link href="/upload">
                  <Button variant="outline" className="h-16 flex flex-col items-center justify-center w-full">
                    <Plus className="w-5 h-5 mb-1" />
                    Upload Video
                  </Button>
                </Link>
                <Link href="/messages">
                  <Button variant="outline" className="h-16 flex flex-col items-center justify-center w-full">
                    <MessageSquare className="w-5 h-5 mb-1" />
                    Messages
                  </Button>
                </Link>
                <Link href="/settings">
                  <Button variant="outline" className="h-16 flex flex-col items-center justify-center w-full">
                    <Users className="w-5 h-5 mb-1" />
                    Edit Profile
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Status */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Profile Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Profile Complete</span>
                  <Badge variant="success">85%</Badge>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-field-green h-2 rounded-full w-[85%]" />
                </div>
                <div className="text-sm text-slate-600">
                  <p className="mb-2">Missing:</p>
                  <ul className="list-disc list-inside text-xs space-y-1">
                    <li>Phone number verification</li>
                    <li>Add more video highlights</li>
                  </ul>
                </div>
                <Button size="sm" className="w-full">
                  Complete Profile
                </Button>
              </div>
            </Card>

            {/* Upcoming Events */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Upcoming Events</h3>
              <div className="space-y-4">
                {dashboardData.upcomingEvents.map((event) => (
                  <div key={event.id} className="border-l-4 border-field-green pl-3">
                    <h4 className="font-medium text-sm">{event.title}</h4>
                    <p className="text-xs text-slate-500 flex items-center mt-1">
                      <Calendar className="w-3 h-3 mr-1" />
                      {event.date} • {event.location}
                    </p>
                    <Badge variant="outline" className="text-xs mt-2">
                      {event.type}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button variant="outline" size="sm" className="w-full mt-4">
                View All Events
              </Button>
            </Card>

            {/* Tips */}
            <Card className="p-6 bg-gradient-to-br from-field-green/5 to-trust-blue/5">
              <h3 className="text-lg font-semibold mb-2">💡 Pro Tip</h3>
              <p className="text-sm text-slate-600 mb-4">
                Players with complete profiles and recent video uploads get 3x more scout views!
              </p>
              <Button size="sm" variant="outline">
                Learn More
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
