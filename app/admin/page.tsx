'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  MessageSquare, 
  Flag, 
  TrendingUp,
  Eye,
  CheckCircle,
  AlertTriangle,
  MoreHorizontal,
  Search,
  Filter
} from 'lucide-react';

// Mock admin data
const adminStats = {
  totalUsers: 3847,
  pendingReviews: 23,
  reportedContent: 8,
  activeUsers: 1892
};

const pendingReviews = [
  {
    id: 1,
    type: 'player',
    name: 'John Doe',
    email: 'john.doe@example.com',
    submittedAt: '2024-01-28T10:30:00Z',
    status: 'pending'
  },
  {
    id: 2,
    type: 'video',
    name: 'Training Highlights - Alex Smith',
    submittedBy: 'Alex Smith',
    submittedAt: '2024-01-28T09:15:00Z',
    status: 'pending'
  }
];

const reportedContent = [
  {
    id: 1,
    type: 'profile',
    content: 'Inappropriate profile content',
    reportedBy: 'User123',
    reportedAt: '2024-01-28T11:00:00Z',
    severity: 'medium'
  },
  {
    id: 2,
    type: 'message',
    content: 'Spam messages',
    reportedBy: 'ScoutABC',
    reportedAt: '2024-01-28T08:45:00Z',
    severity: 'low'
  }
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const handleApprove = (id: number, type: string) => {
    console.log(`Approving ${type} with id ${id}`);
    alert(`${type} approved successfully!`);
  };

  const handleReject = (id: number, type: string) => {
    console.log(`Rejecting ${type} with id ${id}`);
    alert(`${type} rejected successfully!`);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Users</p>
              <p className="text-2xl font-bold text-slate-900">{adminStats.totalUsers.toLocaleString()}</p>
            </div>
            <Users className="h-8 w-8 text-field-green" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Pending Reviews</p>
              <p className="text-2xl font-bold text-orange-600">{adminStats.pendingReviews}</p>
            </div>
            <Eye className="h-8 w-8 text-orange-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Reported Content</p>
              <p className="text-2xl font-bold text-red-600">{adminStats.reportedContent}</p>
            </div>
            <Flag className="h-8 w-8 text-red-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Active Users</p>
              <p className="text-2xl font-bold text-green-600">{adminStats.activeUsers.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-500" />
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent User Registrations</h3>
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">New Player #{item}</p>
                  <p className="text-sm text-slate-500">2 hours ago</p>
                </div>
                <Badge variant="success">Approved</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">System Alerts</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="font-medium text-yellow-800">High Traffic</p>
                <p className="text-sm text-yellow-700">Server load at 85%</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderReviews = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Pending Reviews</h2>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {pendingReviews.map((item) => (
          <Card key={item.id} className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <Badge variant="outline">{item.type}</Badge>
                  <span className="text-sm text-slate-500">
                    {new Date(item.submittedAt).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="font-semibold text-lg">{item.name}</h3>
                {item.type === 'player' && (
                  <p className="text-slate-600">{item.email}</p>
                )}
                {item.type === 'video' && (
                  <p className="text-slate-600">Submitted by: {item.submittedBy}</p>
                )}
              </div>
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleReject(item.id, item.type)}
                >
                  Reject
                </Button>
                <Button 
                  size="sm"
                  onClick={() => handleApprove(item.id, item.type)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Reported Content</h2>
        <Button variant="outline" size="sm">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {reportedContent.map((report) => (
          <Card key={report.id} className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <Badge variant={
                    report.severity === 'high' ? 'destructive' :
                    report.severity === 'medium' ? 'warning' : 'secondary'
                  }>
                    {report.severity} priority
                  </Badge>
                  <Badge variant="outline">{report.type}</Badge>
                </div>
                <h3 className="font-semibold">{report.content}</h3>
                <p className="text-slate-600">
                  Reported by: {report.reportedBy} on {new Date(report.reportedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  Dismiss
                </Button>
                <Button variant="destructive" size="sm">
                  Take Action
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
          <p className="text-slate-600">Manage users, content, and platform operations</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'reviews', label: `Reviews (${adminStats.pendingReviews})` },
              { id: 'reports', label: `Reports (${adminStats.reportedContent})` },
              { id: 'users', label: 'Users' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-field-green text-field-green'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'reviews' && renderReviews()}
        {activeTab === 'reports' && renderReports()}
        {activeTab === 'users' && (
          <div className="text-center text-slate-500 py-8">
            User management interface coming soon...
          </div>
        )}
      </div>
    </div>
  );
}
