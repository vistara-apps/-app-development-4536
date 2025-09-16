import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';

const steps = [
  {
    title: 'Tell us about your business',
    description: 'Help us understand your vision',
  },
  {
    title: 'Choose your industry',
    description: 'This helps us customize your experience',
  },
  {
    title: 'Set your goals',
    description: 'What do you want to achieve first?',
  },
];

const industries = [
  'Technology', 'E-commerce', 'Consulting', 'Food & Beverage',
  'Health & Wellness', 'Education', 'Creative Services', 'Other'
];

const goals = [
  'Create a professional brand identity',
  'Build a website and online presence',
  'Get legal and admin setup help',
  'Launch with marketing materials',
  'All of the above'
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [businessName, setBusinessName] = useState('');
  const [businessIdea, setBusinessIdea] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedGoals, setSelectedGoals] = useState([]);
  const { state, dispatch } = useUser();
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Create project with gathered information
      dispatch({
        type: 'CREATE_PROJECT',
        payload: {
          projectName: businessName || 'My Business',
          userId: state.user.userId,
          businessIdea,
          targetAudience,
          industry: selectedIndustry,
          goals: selectedGoals,
        }
      });
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleGoal = (goal) => {
    setSelectedGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    );
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return businessName.trim() && businessIdea.trim() && targetAudience.trim();
      case 1:
        return selectedIndustry;
      case 2:
        return selectedGoals.length > 0;
      default:
        return false;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                index <= currentStep ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {index < currentStep ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-medium">{index + 1}</span>
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 h-1 mx-2 ${
                  index < currentStep ? 'bg-primary' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">{steps[currentStep].title}</h2>
          <p className="text-gray-600">{steps[currentStep].description}</p>
        </div>
      </div>

      {/* Step content */}
      <div className="card mb-8">
        {currentStep === 0 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your business name? (or working title)
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="input-field"
                placeholder="e.g., Awesome Tech Solutions"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe your business idea
              </label>
              <textarea
                value={businessIdea}
                onChange={(e) => setBusinessIdea(e.target.value)}
                className="input-field min-h-[100px]"
                placeholder="Tell us what your business does and what makes it special..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Who is your target audience?
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="input-field"
                placeholder="e.g., Small business owners, young professionals, etc."
              />
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div>
            <p className="text-gray-600 mb-6">
              Select the industry that best describes your business:
            </p>
            <div className="grid grid-cols-2 gap-3">
              {industries.map((industry) => (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`p-4 border rounded-lg text-left transition-colors ${
                    selectedIndustry === industry
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border hover:border-gray-300'
                  }`}
                >
                  {industry}
                </button>
              ))}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <p className="text-gray-600 mb-6">
              What would you like to focus on first? (Select all that apply)
            </p>
            <div className="space-y-3">
              {goals.map((goal) => (
                <button
                  key={goal}
                  onClick={() => toggleGoal(goal)}
                  className={`w-full p-4 border rounded-lg text-left transition-colors ${
                    selectedGoals.includes(goal)
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-4 h-4 rounded border mr-3 flex items-center justify-center ${
                      selectedGoals.includes(goal) ? 'bg-primary border-primary' : 'border-gray-300'
                    }`}>
                      {selectedGoals.includes(goal) && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                    {goal}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={handleBack}
          className={`btn-secondary ${currentStep === 0 ? 'invisible' : ''}`}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={!isStepValid()}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {currentStep === steps.length - 1 ? 'Complete Setup' : 'Next'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  );
}