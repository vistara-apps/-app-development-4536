import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { 
  Palette, 
  Globe, 
  Megaphone, 
  FileText, 
  CheckCircle,
  Clock,
  ArrowRight,
  TrendingUp,
  Target,
  Zap
} from 'lucide-react';

const features = [
  {
    title: 'Brand Identity',
    description: 'Create your logo and brand guidelines',
    icon: Palette,
    href: '/branding',
    status: 'pending',
    color: 'bg-purple-500',
  },
  {
    title: 'Website Builder',
    description: 'Build your professional website',
    icon: Globe,
    href: '/website',
    status: 'pending',
    color: 'bg-blue-500',
  },
  {
    title: 'Marketing Assets',
    description: 'Generate launch marketing materials',
    icon: Megaphone,
    href: '/marketing',
    status: 'pending',
    color: 'bg-green-500',
  },
  {
    title: 'Legal Resources',
    description: 'Handle incorporation and legal docs',
    icon: FileText,
    href: '/legal',
    status: 'pending',
    color: 'bg-orange-500',
  },
];

const quickStats = [
  { label: 'Project Progress', value: '25%', icon: TrendingUp },
  { label: 'Tasks Completed', value: '2/8', icon: Target },
  { label: 'Days to Launch', value: '12', icon: Zap },
];

export default function Dashboard() {
  const { state } = useUser();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent text-white rounded-lg p-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold mb-4">
            Welcome back, {state.user?.email}! 👋
          </h1>
          <p className="text-lg opacity-90 mb-6">
            {state.currentProject 
              ? `Let's continue building ${state.currentProject.projectName}`
              : "Let's get your business launched!"
            }
          </p>
          {state.subscriptionTier && (
            <div className="inline-flex items-center bg-white/20 rounded-full px-4 py-2">
              <span className="text-sm font-medium capitalize">
                {state.subscriptionTier} Plan
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Overview */}
      {state.currentProject && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Current Project</h2>
          <div className="bg-surface rounded-lg p-4">
            <h3 className="font-medium text-lg">{state.currentProject.projectName}</h3>
            <p className="text-gray-600 mb-3">{state.currentProject.businessIdea}</p>
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="w-4 h-4 mr-1" />
              Started {new Date(state.currentProject.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      )}

      {/* Features Grid */}
      <div>
        <h2 className="text-xl font-semibold mb-6">Your Business Toolkit</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.href}
              className="card hover:shadow-lg transition-shadow group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                    <p className="text-gray-600 mb-3">{feature.description}</p>
                    <div className="flex items-center">
                      {feature.status === 'completed' ? (
                        <div className="flex items-center text-green-600">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          <span className="text-sm">Completed</span>
                        </div>
                      ) : (
                        <div className="flex items-center text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="text-sm">Not started</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-surface rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <div>
              <p className="font-medium">Account created</p>
              <p className="text-sm text-gray-600">Welcome to LaunchNest!</p>
            </div>
          </div>
          {state.subscriptionTier && (
            <div className="flex items-center space-x-3 p-3 bg-surface rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div>
                <p className="font-medium">Subscription activated</p>
                <p className="text-sm text-gray-600 capitalize">{state.subscriptionTier} plan</p>
              </div>
            </div>
          )}
          {state.currentProject && (
            <div className="flex items-center space-x-3 p-3 bg-surface rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div>
                <p className="font-medium">Project created</p>
                <p className="text-sm text-gray-600">{state.currentProject.projectName}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}