import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  FileText, 
  Download, 
  CheckCircle, 
  AlertCircle,
  ExternalLink,
  Shield,
  Building,
  Users,
  Calculator,
  Book,
  HelpCircle
} from 'lucide-react';

const businessTypes = [
  {
    id: 'llc',
    name: 'Limited Liability Company (LLC)',
    description: 'Most popular choice for small businesses',
    pros: ['Personal asset protection', 'Tax flexibility', 'Simple management'],
    cons: ['Self-employment taxes', 'Limited life in some states'],
    recommended: true,
  },
  {
    id: 'corporation',
    name: 'Corporation (C-Corp)',
    description: 'Best for businesses seeking investment',
    pros: ['Strong liability protection', 'Easy to raise capital', 'Tax advantages'],
    cons: ['Double taxation', 'Complex compliance', 'More expensive'],
    recommended: false,
  },
  {
    id: 'scorp',
    name: 'S Corporation',
    description: 'Avoid double taxation of C-Corp',
    pros: ['Pass-through taxation', 'Liability protection', 'Credibility'],
    cons: ['Strict requirements', 'Limited ownership', 'Payroll requirements'],
    recommended: false,
  },
  {
    id: 'partnership',
    name: 'Partnership',
    description: 'For businesses with multiple owners',
    pros: ['Simple formation', 'Pass-through taxation', 'Shared responsibility'],
    cons: ['Personal liability', 'Potential disputes', 'Limited life'],
    recommended: false,
  },
];

const documents = [
  {
    id: 'operating_agreement',
    name: 'Operating Agreement',
    description: 'Defines ownership structure and operating procedures',
    required: 'LLC',
    complexity: 'Medium',
  },
  {
    id: 'bylaws',
    name: 'Corporate Bylaws',
    description: 'Internal rules for corporation management',
    required: 'Corporation',
    complexity: 'High',
  },
  {
    id: 'partnership_agreement',
    name: 'Partnership Agreement',
    description: 'Outlines partnership terms and responsibilities',
    required: 'Partnership',
    complexity: 'Medium',
  },
  {
    id: 'privacy_policy',
    name: 'Privacy Policy',
    description: 'Required if you collect customer data',
    required: 'All (if applicable)',
    complexity: 'Low',
  },
  {
    id: 'terms_of_service',
    name: 'Terms of Service',
    description: 'Legal terms for your products or services',
    required: 'All (if applicable)',
    complexity: 'Medium',
  },
];

const steps = [
  {
    title: 'Choose Business Structure',
    description: 'Select the legal structure that best fits your business',
    icon: Building,
    completed: false,
  },
  {
    title: 'Register Your Business',
    description: 'File formation documents with your state',
    icon: FileText,
    completed: false,
  },
  {
    title: 'Get Federal Tax ID (EIN)',
    description: 'Obtain your Employer Identification Number',
    icon: Calculator,
    completed: false,
  },
  {
    title: 'Create Legal Documents',
    description: 'Draft necessary agreements and policies',
    icon: Shield,
    completed: false,
  },
];

export default function LegalResources() {
  const { state } = useUser();
  const [selectedBusinessType, setSelectedBusinessType] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [checkedSteps, setCheckedSteps] = useState([]);

  const toggleStep = (stepIndex) => {
    setCheckedSteps(prev => 
      prev.includes(stepIndex)
        ? prev.filter(i => i !== stepIndex)
        : [...prev, stepIndex]
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Legal & Administrative Foundation</h1>
        <p className="text-gray-600">
          Navigate business formation and legal requirements with confidence. Get the documents and guidance you need to protect your business.
        </p>
      </div>

      {/* Warning Banner */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-medium text-yellow-800 mb-1">Legal Disclaimer</h3>
            <p className="text-sm text-yellow-700">
              This information is for educational purposes only and does not constitute legal advice. 
              Consider consulting with a qualified attorney for your specific situation.
            </p>
          </div>
        </div>
      </div>

      {/* Progress Checklist */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-6">Formation Checklist</h2>
        
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-surface rounded-lg">
              <button
                onClick={() => toggleStep(index)}
                className={`w-6 h-6 rounded border-2 flex items-center justify-center mt-1 ${
                  checkedSteps.includes(index)
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                {checkedSteps.includes(index) && (
                  <CheckCircle className="w-4 h-4" />
                )}
              </button>
              
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <step.icon className="w-5 h-5 text-primary" />
                  <h3 className="font-medium">{step.title}</h3>
                </div>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Business Structure Selection */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-6">Choose Your Business Structure</h2>
        
        <div className="space-y-4">
          {businessTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedBusinessType(type.id)}
              className={`w-full text-left border rounded-lg p-4 transition-all ${
                selectedBusinessType === type.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-gray-300'
              } ${type.recommended ? 'ring-2 ring-green-200' : ''}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold flex items-center">
                    {type.name}
                    {type.recommended && (
                      <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        Recommended
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{type.description}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-medium text-green-700 mb-2">Pros:</h4>
                  <ul className="space-y-1">
                    {type.pros.map((pro, index) => (
                      <li key={index} className="flex items-center text-green-600">
                        <CheckCircle className="w-3 h-3 mr-2" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-medium text-red-700 mb-2">Cons:</h4>
                  <ul className="space-y-1">
                    {type.cons.map((con, index) => (
                      <li key={index} className="flex items-center text-red-600">
                        <AlertCircle className="w-3 h-3 mr-2" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Document Templates */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-6">Legal Document Templates</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {documents.map((doc) => (
            <div key={doc.id} className="border border-border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold">{doc.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
                </div>
                <FileText className="w-5 h-5 text-gray-400" />
              </div>
              
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="text-gray-500">Required for: {doc.required}</span>
                <span className={`px-2 py-1 rounded text-xs ${
                  doc.complexity === 'Low' ? 'bg-green-100 text-green-800' :
                  doc.complexity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {doc.complexity} Complexity
                </span>
              </div>
              
              <button className="btn-secondary w-full">
                <Download className="w-4 h-4 mr-2" />
                Download Template
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* State Resources */}
        <div className="card">
          <h3 className="font-semibold mb-4 flex items-center">
            <Building className="w-5 h-5 mr-2 text-primary" />
            State Resources
          </h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 bg-surface rounded-lg hover:bg-gray-100 transition-colors">
              <span className="text-sm">Secretary of State Filing</span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-surface rounded-lg hover:bg-gray-100 transition-colors">
              <span className="text-sm">Business License Requirements</span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-surface rounded-lg hover:bg-gray-100 transition-colors">
              <span className="text-sm">Tax Registration</span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Federal Resources */}
        <div className="card">
          <h3 className="font-semibold mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-primary" />
            Federal Resources
          </h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 bg-surface rounded-lg hover:bg-gray-100 transition-colors">
              <span className="text-sm">Apply for EIN (IRS)</span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-surface rounded-lg hover:bg-gray-100 transition-colors">
              <span className="text-sm">SCORE Business Mentors</span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-surface rounded-lg hover:bg-gray-100 transition-colors">
              <span className="text-sm">SBA Resources</span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="card mt-8">
        <h2 className="text-xl font-semibold mb-6 flex items-center">
          <HelpCircle className="w-6 h-6 mr-2 text-primary" />
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-4">
          <div className="border-b border-border pb-4">
            <h3 className="font-medium mb-2">How long does it take to form an LLC?</h3>
            <p className="text-sm text-gray-600">
              Typically 1-3 weeks depending on your state. Some states offer expedited processing for an additional fee.
            </p>
          </div>
          
          <div className="border-b border-border pb-4">
            <h3 className="font-medium mb-2">Do I need a registered agent?</h3>
            <p className="text-sm text-gray-600">
              Yes, most states require a registered agent for LLCs and corporations. This can be you, a friend, or a professional service.
            </p>
          </div>
          
          <div className="border-b border-border pb-4">
            <h3 className="font-medium mb-2">What's the difference between state and federal taxes?</h3>
            <p className="text-sm text-gray-600">
              You'll typically need to register for both state and federal taxes. Federal requires an EIN, while state requirements vary.
            </p>
          </div>
          
          <div>
            <h3 className="font-medium mb-2">Should I hire a lawyer?</h3>
            <p className="text-sm text-gray-600">
              For simple formations, DIY is often sufficient. Consider a lawyer for complex situations, multiple owners, or if you have specific concerns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}