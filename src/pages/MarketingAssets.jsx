import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Megaphone, 
  Download, 
  Share2, 
  Mail, 
  Calendar,
  CheckCircle,
  Copy,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  Image as ImageIcon
} from 'lucide-react';

const assetTypes = [
  {
    id: 'social',
    name: 'Social Media Posts',
    description: 'Eye-catching posts for all major platforms',
    icon: Share2,
    platforms: ['Instagram', 'Facebook', 'Twitter', 'LinkedIn'],
  },
  {
    id: 'email',
    name: 'Email Announcements',
    description: 'Professional email templates for your launch',
    icon: Mail,
    templates: ['Launch Announcement', 'Welcome Series', 'Newsletter'],
  },
  {
    id: 'marketing',
    name: 'Marketing Materials',
    description: 'Flyers, business cards, and promotional content',
    icon: Megaphone,
    materials: ['Business Cards', 'Flyers', 'Brochures', 'Banners'],
  },
];

const socialPlatforms = [
  { name: 'Instagram', icon: Instagram, size: '1080x1080', color: '#E4405F' },
  { name: 'Facebook', icon: Facebook, size: '1200x630', color: '#1877F2' },
  { name: 'Twitter', icon: Twitter, size: '1200x675', color: '#1DA1F2' },
  { name: 'LinkedIn', icon: Linkedin, size: '1200x627', color: '#0A66C2' },
];

const emailTemplates = [
  {
    id: 1,
    name: 'Launch Announcement',
    subject: "🚀 We're Live! Introducing [Business Name]",
    preview: "We're excited to announce the launch of our new business...",
  },
  {
    id: 2,
    name: 'Welcome Series',
    subject: "Welcome to [Business Name] - Here's what's next",
    preview: "Thank you for joining our community! Here's what you can expect...",
  },
  {
    id: 3,
    name: 'Grand Opening',
    subject: "You're Invited: [Business Name] Grand Opening Event",
    preview: "Join us for our grand opening celebration and enjoy special offers...",
  },
];

export default function MarketingAssets() {
  const { state, dispatch } = useUser();
  const [selectedAssetType, setSelectedAssetType] = useState('social');
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram');
  const [customMessage, setCustomMessage] = useState('');
  const [generatedAssets, setGeneratedAssets] = useState([]);

  const generateSocialPost = () => {
    const businessName = state.currentProject?.projectName || 'Your Business';
    const defaultMessage = customMessage || `🚀 Excited to announce the launch of ${businessName}! We're here to provide exceptional service and value to our community. Follow us for updates and special offers! #NewBusiness #Launch #Entrepreneur`;
    
    const newAsset = {
      assetId: Date.now().toString(),
      projectId: state.currentProject?.projectId,
      type: 'social_post',
      platform: selectedPlatform,
      content: defaultMessage,
      createdAt: new Date().toISOString(),
    };

    setGeneratedAssets(prev => [...prev, newAsset]);
    dispatch({ type: 'ADD_MARKETING_ASSET', payload: newAsset });
  };

  const generateEmailTemplate = (template) => {
    const businessName = state.currentProject?.projectName || 'Your Business';
    const subject = template.subject.replace('[Business Name]', businessName);
    const content = template.preview.replace('[Business Name]', businessName);

    const newAsset = {
      assetId: Date.now().toString(),
      projectId: state.currentProject?.projectId,
      type: 'email_template',
      template: template.name,
      subject,
      content,
      createdAt: new Date().toISOString(),
    };

    setGeneratedAssets(prev => [...prev, newAsset]);
    dispatch({ type: 'ADD_MARKETING_ASSET', payload: newAsset });
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const SocialPostPreview = ({ platform, content }) => {
    const platformData = socialPlatforms.find(p => p.name === platform);
    if (!platformData) return null;

    return (
      <div className="border border-border rounded-lg p-4 max-w-sm">
        <div className="flex items-center mb-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full mr-3"></div>
          <div>
            <div className="font-medium text-sm">{state.currentProject?.projectName || 'Your Business'}</div>
            <div className="text-xs text-gray-500">@yourbusiness</div>
          </div>
        </div>
        
        <div className="mb-3">
          <div className={`w-full h-32 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold`}>
            <ImageIcon className="w-8 h-8" />
          </div>
        </div>
        
        <div className="text-sm text-gray-800 mb-3">{content}</div>
        
        <div className="flex items-center text-xs text-gray-500 space-x-4">
          <span>❤️ 0</span>
          <span>💬 0</span>
          <span>🔄 0</span>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Marketing Assets</h1>
        <p className="text-gray-600">
          Generate professional marketing materials to announce your business launch and engage your audience.
        </p>
      </div>

      {/* Asset Type Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {assetTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedAssetType(type.id)}
            className={`card text-left transition-all ${
              selectedAssetType === type.id
                ? 'ring-2 ring-primary border-primary'
                : 'hover:shadow-lg'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mt-1">
                <type.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{type.name}</h3>
                <p className="text-sm text-gray-600">{type.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Content Based on Selected Type */}
      {selectedAssetType === 'social' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Generator */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Create Social Media Posts</h2>
            
            {/* Platform Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Platform
              </label>
              <div className="grid grid-cols-2 gap-3">
                {socialPlatforms.map((platform) => (
                  <button
                    key={platform.name}
                    onClick={() => setSelectedPlatform(platform.name)}
                    className={`p-3 border rounded-lg flex items-center space-x-2 transition-colors ${
                      selectedPlatform === platform.name
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-gray-300'
                    }`}
                  >
                    <platform.icon className="w-5 h-5" style={{ color: platform.color }} />
                    <div className="text-left">
                      <div className="font-medium text-sm">{platform.name}</div>
                      <div className="text-xs text-gray-500">{platform.size}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Message */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Message (optional)
              </label>
              <textarea
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="input-field min-h-[100px]"
                placeholder="Write your own message or leave blank for AI-generated content..."
              />
            </div>

            <button
              onClick={generateSocialPost}
              className="btn-primary w-full"
            >
              <Megaphone className="w-4 h-4 mr-2" />
              Generate Post
            </button>
          </div>

          {/* Preview */}
          <div>
            <h3 className="font-medium mb-4">Preview</h3>
            <SocialPostPreview 
              platform={selectedPlatform}
              content={customMessage || `🚀 Excited to announce the launch of ${state.currentProject?.projectName || 'Your Business'}! We're here to provide exceptional service and value to our community. Follow us for updates and special offers! #NewBusiness #Launch #Entrepreneur`}
            />
          </div>
        </div>
      )}

      {selectedAssetType === 'email' && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">Email Templates</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {emailTemplates.map((template) => (
              <div key={template.id} className="border border-border rounded-lg p-4">
                <h3 className="font-semibold mb-2">{template.name}</h3>
                <p className="text-sm text-gray-600 mb-3">
                  <strong>Subject:</strong> {template.subject.replace('[Business Name]', state.currentProject?.projectName || 'Your Business')}
                </p>
                <p className="text-sm text-gray-600 mb-4">{template.preview}</p>
                <button
                  onClick={() => generateEmailTemplate(template)}
                  className="btn-secondary w-full"
                >
                  Generate Template
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedAssetType === 'marketing' && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">Marketing Materials</h2>
          
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Coming Soon</h3>
            <p className="text-gray-600 mb-6">
              Professional marketing materials including business cards, flyers, and brochures will be available soon.
            </p>
            <button className="btn-secondary">
              Request Early Access
            </button>
          </div>
        </div>
      )}

      {/* Generated Assets */}
      {generatedAssets.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-6">Your Generated Assets</h2>
          
          <div className="space-y-4">
            {generatedAssets.map((asset) => (
              <div key={asset.assetId} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="font-medium">
                        {asset.type === 'social_post' 
                          ? `${asset.platform} Post` 
                          : asset.template
                        }
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(asset.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    
                    {asset.type === 'social_post' && (
                      <p className="text-gray-700 mb-3">{asset.content}</p>
                    )}
                    
                    {asset.type === 'email_template' && (
                      <div className="mb-3">
                        <p className="font-medium text-sm mb-1">Subject: {asset.subject}</p>
                        <p className="text-gray-700">{asset.content}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => copyToClipboard(asset.type === 'social_post' ? asset.content : `${asset.subject}\n\n${asset.content}`)}
                      className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                      title="Copy to clipboard"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}