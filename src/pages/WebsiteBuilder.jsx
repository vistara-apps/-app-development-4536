import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Globe, 
  Eye, 
  Code, 
  Smartphone, 
  Monitor, 
  CheckCircle,
  Edit3,
  Save,
  ExternalLink
} from 'lucide-react';

const templates = [
  {
    id: 1,
    name: 'Professional Services',
    description: 'Perfect for consultants and service providers',
    image: '/api/placeholder/300/200',
    category: 'Business',
  },
  {
    id: 2,
    name: 'E-commerce Store',
    description: 'Sell products online with this modern template',
    image: '/api/placeholder/300/200',
    category: 'E-commerce',
  },
  {
    id: 3,
    name: 'Creative Portfolio',
    description: 'Showcase your work with style',
    image: '/api/placeholder/300/200',
    category: 'Portfolio',
  },
  {
    id: 4,
    name: 'Restaurant & Food',
    description: 'Perfect for restaurants and food businesses',
    image: '/api/placeholder/300/200',
    category: 'Restaurant',
  },
];

const sections = [
  { id: 'hero', name: 'Hero Section', required: true },
  { id: 'about', name: 'About Us', required: false },
  { id: 'services', name: 'Services', required: false },
  { id: 'contact', name: 'Contact', required: true },
];

export default function WebsiteBuilder() {
  const { state, dispatch } = useUser();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [websiteContent, setWebsiteContent] = useState({
    hero: {
      title: '',
      subtitle: '',
      ctaText: 'Get Started',
    },
    about: {
      title: 'About Us',
      content: '',
    },
    services: {
      title: 'Our Services',
      items: [''],
    },
    contact: {
      title: 'Contact Us',
      email: '',
      phone: '',
      address: '',
    },
  });
  const [previewMode, setPreviewMode] = useState('desktop');

  const steps = [
    { title: 'Choose Template', icon: Globe },
    { title: 'Customize Content', icon: Edit3 },
    { title: 'Preview & Publish', icon: Eye },
  ];

  const updateContent = (section, field, value) => {
    setWebsiteContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const addService = () => {
    setWebsiteContent(prev => ({
      ...prev,
      services: {
        ...prev.services,
        items: [...prev.services.items, ''],
      },
    }));
  };

  const updateService = (index, value) => {
    setWebsiteContent(prev => ({
      ...prev,
      services: {
        ...prev.services,
        items: prev.services.items.map((item, i) => i === index ? value : item),
      },
    }));
  };

  const handlePublish = () => {
    const website = {
      websiteId: Date.now().toString(),
      projectId: state.currentProject?.projectId,
      templateId: selectedTemplate.id,
      content: websiteContent,
      publishedUrl: `https://${state.currentProject?.projectName?.toLowerCase().replace(/\s+/g, '-')}.launchnest.com`,
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'SET_WEBSITE', payload: website });
  };

  const WebsitePreview = () => {
    if (!selectedTemplate) return null;

    return (
      <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${
        previewMode === 'mobile' ? 'max-w-sm mx-auto' : 'w-full'
      }`}>
        {/* Hero Section */}
        <div className="bg-primary text-white p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">
            {websiteContent.hero.title || state.currentProject?.projectName || 'Your Business Name'}
          </h1>
          <p className="text-lg mb-6">
            {websiteContent.hero.subtitle || 'Your business description goes here'}
          </p>
          <button className="bg-white text-primary px-6 py-3 rounded-lg font-medium">
            {websiteContent.hero.ctaText}
          </button>
        </div>

        {/* About Section */}
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-4">{websiteContent.about.title}</h2>
          <p className="text-gray-600">
            {websiteContent.about.content || 'Tell your customers about your business, mission, and what makes you unique.'}
          </p>
        </div>

        {/* Services Section */}
        <div className="p-8 bg-surface">
          <h2 className="text-2xl font-bold mb-6">{websiteContent.services.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {websiteContent.services.items.filter(item => item.trim()).map((service, index) => (
              <div key={index} className="bg-white p-4 rounded-lg">
                <h3 className="font-semibold">{service}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6">{websiteContent.contact.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-600 mb-2">Email: {websiteContent.contact.email || 'your@email.com'}</p>
              <p className="text-gray-600 mb-2">Phone: {websiteContent.contact.phone || '+1 (555) 123-4567'}</p>
              <p className="text-gray-600">Address: {websiteContent.contact.address || 'Your business address'}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Build Your Website</h1>
        <p className="text-gray-600">
          Create a professional website that showcases your business and converts visitors into customers.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8 bg-white rounded-lg p-4 shadow-card">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              index <= currentStep ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {index < currentStep ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <step.icon className="w-5 h-5" />
              )}
            </div>
            <span className={`ml-2 text-sm font-medium ${
              index <= currentStep ? 'text-gray-900' : 'text-gray-500'
            }`}>
              {step.title}
            </span>
            {index < steps.length - 1 && (
              <div className={`w-16 h-1 mx-4 ${
                index < currentStep ? 'bg-primary' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      {currentStep === 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">Choose Your Template</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template)}
                className={`text-left border rounded-lg overflow-hidden transition-all ${
                  selectedTemplate?.id === template.id
                    ? 'border-primary ring-2 ring-primary/20'
                    : 'border-border hover:border-gray-300'
                }`}
              >
                <div className="h-40 bg-surface flex items-center justify-center">
                  <Globe className="w-12 h-12 text-gray-400" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1">{template.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                  <span className="text-xs bg-surface px-2 py-1 rounded">{template.category}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 1 && selectedTemplate && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Content Editor */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-6">Customize Your Content</h2>
            
            <div className="space-y-6">
              {/* Hero Section */}
              <div>
                <h3 className="font-medium mb-3">Hero Section</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Main headline"
                    value={websiteContent.hero.title}
                    onChange={(e) => updateContent('hero', 'title', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Subtitle or description"
                    value={websiteContent.hero.subtitle}
                    onChange={(e) => updateContent('hero', 'subtitle', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Call-to-action button text"
                    value={websiteContent.hero.ctaText}
                    onChange={(e) => updateContent('hero', 'ctaText', e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>

              {/* About Section */}
              <div>
                <h3 className="font-medium mb-3">About Section</h3>
                <textarea
                  placeholder="Tell your story..."
                  value={websiteContent.about.content}
                  onChange={(e) => updateContent('about', 'content', e.target.value)}
                  className="input-field min-h-[100px]"
                />
              </div>

              {/* Services Section */}
              <div>
                <h3 className="font-medium mb-3">Services</h3>
                <div className="space-y-2">
                  {websiteContent.services.items.map((service, index) => (
                    <input
                      key={index}
                      type="text"
                      placeholder={`Service ${index + 1}`}
                      value={service}
                      onChange={(e) => updateService(index, e.target.value)}
                      className="input-field"
                    />
                  ))}
                  <button
                    onClick={addService}
                    className="btn-secondary w-full"
                  >
                    Add Service
                  </button>
                </div>
              </div>

              {/* Contact Section */}
              <div>
                <h3 className="font-medium mb-3">Contact Information</h3>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Email address"
                    value={websiteContent.contact.email}
                    onChange={(e) => updateContent('contact', 'email', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="tel"
                    placeholder="Phone number"
                    value={websiteContent.contact.phone}
                    onChange={(e) => updateContent('contact', 'phone', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Business address"
                    value={websiteContent.contact.address}
                    onChange={(e) => updateContent('contact', 'address', e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium">Live Preview</h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`p-2 rounded ${previewMode === 'desktop' ? 'bg-primary text-white' : 'bg-gray-100'}`}
                >
                  <Monitor className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`p-2 rounded ${previewMode === 'mobile' ? 'bg-primary text-white' : 'bg-gray-100'}`}
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="border border-border rounded-lg overflow-hidden">
              <WebsitePreview />
            </div>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="text-center">
          <div className="card max-w-2xl mx-auto">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-4">Your Website is Ready!</h2>
            <p className="text-gray-600 mb-6">
              Your professional website has been created and is ready to go live.
            </p>
            
            <div className="bg-surface rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-2">Your website will be available at:</p>
              <div className="flex items-center justify-center space-x-2">
                <code className="bg-white px-3 py-2 rounded border text-sm">
                  {state.currentProject?.projectName?.toLowerCase().replace(/\s+/g, '-')}.launchnest.com
                </code>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handlePublish}
                className="btn-primary"
              >
                <Save className="w-4 h-4 mr-2" />
                Publish Website
              </button>
              <button className="btn-secondary">
                <Eye className="w-4 h-4 mr-2" />
                Preview Live Site
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          className={`btn-secondary ${currentStep === 0 ? 'invisible' : ''}`}
        >
          Previous
        </button>

        <button
          onClick={() => {
            if (currentStep === steps.length - 1) {
              handlePublish();
            } else {
              setCurrentStep(currentStep + 1);
            }
          }}
          disabled={currentStep === 0 && !selectedTemplate}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {currentStep === steps.length - 1 ? 'Publish' : 'Next'}
        </button>
      </div>
    </div>
  );
}