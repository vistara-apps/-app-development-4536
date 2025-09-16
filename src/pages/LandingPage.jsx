import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import PaymentForm from '../components/PaymentForm';
import { 
  Rocket, 
  Palette, 
  Globe, 
  Megaphone, 
  FileText, 
  Check,
  Star,
  ArrowRight,
  Users,
  Zap,
  Shield
} from 'lucide-react';

const plans = [
  {
    name: 'Seedling',
    price: 49,
    description: 'Perfect for testing your business idea',
    features: [
      'Basic branding & logo creation',
      'Simple website template',
      'Business name suggestions',
      'Essential legal guidance',
      'Email support'
    ],
    popular: false,
  },
  {
    name: 'Sprout',
    price: 99,
    description: 'Everything you need to launch',
    features: [
      'Premium branding package',
      'Custom website builder',
      'Launch marketing assets',
      'Social media templates',
      'Priority support',
      'Business incorporation guide'
    ],
    popular: true,
  },
  {
    name: 'Grove',
    price: 199,
    description: 'Scale your business with confidence',
    features: [
      'Premium branding & design',
      'Advanced website features',
      'Complete marketing suite',
      'Legal document templates',
      '1-on-1 consultation calls',
      'White-glove onboarding'
    ],
    popular: false,
  },
];

const features = [
  {
    icon: Palette,
    title: 'Brand Identity Essentials',
    description: 'Create a memorable brand with AI-powered naming and logo generation.'
  },
  {
    icon: Globe,
    title: 'Website & Online Presence',
    description: 'Launch a professional website with customizable templates in minutes.'
  },
  {
    icon: FileText,
    title: 'Legal & Admin Foundation',
    description: 'Navigate incorporation and legal requirements with expert guidance.'
  },
  {
    icon: Megaphone,
    title: 'Launch Marketing Pack',
    description: 'Get pre-designed marketing assets to announce your business launch.'
  },
];

export default function LandingPage() {
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { dispatch } = useUser();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Mock authentication
    dispatch({ 
      type: 'SET_USER', 
      payload: { 
        userId: '1', 
        email,
        businessName: '',
        brandAssets: null,
        websiteConfig: null,
        legalDocsStatus: 'pending',
        marketingAssetsGenerated: false
      } 
    });
    navigate('/onboarding');
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setShowPayment(true);
  };

  if (showPayment) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <PaymentForm 
          plan={selectedPlan} 
          onBack={() => setShowPayment(false)}
        />
      </div>
    );
  }

  if (showLogin) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="card">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">LaunchNest</span>
              </div>
              <h2 className="text-xl font-semibold">Welcome back</h2>
              <p className="text-gray-600">Sign in to continue your journey</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  required
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Sign In
              </button>
            </form>

            <div className="mt-6 text-center">
              <button 
                onClick={() => setShowLogin(false)}
                className="text-primary hover:underline"
              >
                Back to home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">LaunchNest</span>
            </div>
            <button 
              onClick={() => setShowLogin(true)}
              className="btn-secondary"
            >
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
              Your All-in-One
              <span className="text-primary block">Business Launchpad</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              LaunchNest empowers aspiring entrepreneurs to rapidly launch their ventures with bundled services for branding, legal setup, marketing, and digital presence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => handlePlanSelect(plans[1])}
                className="btn-primary inline-flex items-center"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button className="btn-secondary">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything you need to launch
            </h2>
            <p className="text-lg text-gray-600">
              From idea to launch in weeks, not months
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Choose your plan
            </h2>
            <p className="text-lg text-gray-600">
              Start small, scale when you're ready
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`relative ${plan.popular ? 'ring-2 ring-primary' : ''} card`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="text-3xl font-bold">
                    ${plan.price}
                    <span className="text-lg font-normal text-gray-600">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => handlePlanSelect(plan)}
                  className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                    plan.popular 
                      ? 'bg-primary text-white hover:opacity-90' 
                      : 'bg-surface text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="card">
              <Users className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">500+</div>
              <div className="text-gray-600">Businesses Launched</div>
            </div>
            <div className="card">
              <Zap className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">2 weeks</div>
              <div className="text-gray-600">Average Launch Time</div>
            </div>
            <div className="card">
              <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">99%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">LaunchNest</span>
          </div>
          <div className="text-center text-gray-400">
            <p>&copy; 2024 LaunchNest. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}