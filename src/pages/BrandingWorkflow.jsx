import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Palette, 
  Type, 
  Download, 
  RefreshCw, 
  CheckCircle,
  Lightbulb,
  Sparkles
} from 'lucide-react';

const colorPalettes = [
  { name: 'Professional Blue', primary: '#2563eb', secondary: '#60a5fa', accent: '#1e40af' },
  { name: 'Creative Purple', primary: '#7c3aed', secondary: '#a78bfa', accent: '#5b21b6' },
  { name: 'Energy Orange', primary: '#ea580c', secondary: '#fb923c', accent: '#c2410c' },
  { name: 'Natural Green', primary: '#059669', secondary: '#34d399', accent: '#047857' },
  { name: 'Elegant Black', primary: '#1f2937', secondary: '#6b7280', accent: '#111827' },
];

const logoTemplates = [
  { id: 1, name: 'Modern Text', type: 'text' },
  { id: 2, name: 'Icon + Text', type: 'combo' },
  { id: 3, name: 'Geometric', type: 'geometric' },
  { id: 4, name: 'Minimalist', type: 'minimal' },
];

const fonts = [
  { name: 'Inter', style: 'font-sans' },
  { name: 'Playfair Display', style: 'font-serif' },
  { name: 'Poppins', style: 'font-sans' },
  { name: 'Montserrat', style: 'font-sans' },
];

export default function BrandingWorkflow() {
  const { state, dispatch } = useUser();
  const [currentStep, setCurrentStep] = useState(0);
  const [businessName, setBusinessName] = useState(state.currentProject?.projectName || '');
  const [selectedPalette, setSelectedPalette] = useState(null);
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [selectedFont, setSelectedFont] = useState(null);
  const [generatedNames, setGeneratedNames] = useState([]);

  const steps = [
    { title: 'Business Name', icon: Type },
    { title: 'Color Palette', icon: Palette },
    { title: 'Logo Design', icon: Sparkles },
    { title: 'Download Assets', icon: Download },
  ];

  const generateBusinessNames = () => {
    const prefixes = ['Next', 'Smart', 'Pro', 'Elite', 'Prime', 'Apex', 'Peak', 'Core'];
    const suffixes = ['Solutions', 'Labs', 'Works', 'Studio', 'Group', 'Tech', 'Co', 'Hub'];
    const names = [];
    
    for (let i = 0; i < 6; i++) {
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
      names.push(`${prefix}${suffix}`);
    }
    
    setGeneratedNames(names);
  };

  const handleComplete = () => {
    const brandKit = {
      brandKitId: Date.now().toString(),
      projectId: state.currentProject?.projectId,
      businessName,
      colorPalette: selectedPalette,
      logoTemplate: selectedLogo,
      typography: selectedFont,
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'SET_BRAND_KIT', payload: brandKit });
  };

  const LogoPreview = ({ template, palette, font, name }) => {
    if (!palette || !name) return null;

    return (
      <div 
        className="w-full h-24 flex items-center justify-center rounded-lg border-2"
        style={{ backgroundColor: palette.primary + '10', borderColor: palette.primary }}
      >
        <div className={`text-xl font-bold ${font?.style || 'font-sans'}`} style={{ color: palette.primary }}>
          {name}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Create Your Brand Identity</h1>
        <p className="text-gray-600">
          Build a professional brand that represents your business values and vision.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8 bg-white rounded-lg p-4 shadow-card">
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
      <div className="card">
        {currentStep === 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Business Name</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter your business name
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="input-field mb-4"
                  placeholder="Your Business Name"
                />
                
                <button
                  onClick={generateBusinessNames}
                  className="btn-secondary mb-4 flex items-center"
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Generate Ideas
                </button>

                {generatedNames.length > 0 && (
                  <div>
                    <h3 className="font-medium mb-3">Suggested Names:</h3>
                    <div className="space-y-2">
                      {generatedNames.map((name, index) => (
                        <button
                          key={index}
                          onClick={() => setBusinessName(name)}
                          className="block w-full text-left p-3 border border-border rounded-md hover:bg-surface transition-colors"
                        >
                          {name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="bg-surface rounded-lg p-6">
                <h3 className="font-medium mb-3">Preview</h3>
                <div className="text-2xl font-bold text-gray-900">
                  {businessName || 'Your Business Name'}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Choose Your Color Palette</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {colorPalettes.map((palette, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedPalette(palette)}
                  className={`p-4 border rounded-lg transition-all ${
                    selectedPalette?.name === palette.name
                      ? 'border-primary ring-2 ring-primary/20'
                      : 'border-border hover:border-gray-300'
                  }`}
                >
                  <div className="flex space-x-2 mb-3">
                    <div 
                      className="w-8 h-8 rounded"
                      style={{ backgroundColor: palette.primary }}
                    />
                    <div 
                      className="w-8 h-8 rounded"
                      style={{ backgroundColor: palette.secondary }}
                    />
                    <div 
                      className="w-8 h-8 rounded"
                      style={{ backgroundColor: palette.accent }}
                    />
                  </div>
                  <div className="text-sm font-medium">{palette.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Design Your Logo</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-3">Logo Style</h3>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {logoTemplates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => setSelectedLogo(template)}
                      className={`p-4 border rounded-lg text-left transition-colors ${
                        selectedLogo?.id === template.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-gray-300'
                      }`}
                    >
                      {template.name}
                    </button>
                  ))}
                </div>

                <h3 className="font-medium mb-3">Typography</h3>
                <div className="space-y-2">
                  {fonts.map((font) => (
                    <button
                      key={font.name}
                      onClick={() => setSelectedFont(font)}
                      className={`w-full p-3 border rounded-lg text-left transition-colors ${
                        selectedFont?.name === font.name
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-gray-300'
                      } ${font.style}`}
                    >
                      {font.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-3">Logo Preview</h3>
                <div className="bg-surface rounded-lg p-6">
                  <LogoPreview 
                    template={selectedLogo}
                    palette={selectedPalette}
                    font={selectedFont}
                    name={businessName}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-4">Your Brand Kit is Ready!</h2>
            <p className="text-gray-600 mb-6">
              Download your brand assets and start using them across all your business materials.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="card">
                <h3 className="font-medium mb-2">Logo Files</h3>
                <p className="text-sm text-gray-600 mb-3">PNG, SVG, PDF formats</p>
                <button className="btn-secondary w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
              
              <div className="card">
                <h3 className="font-medium mb-2">Color Palette</h3>
                <p className="text-sm text-gray-600 mb-3">Hex codes & guidelines</p>
                <button className="btn-secondary w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
              
              <div className="card">
                <h3 className="font-medium mb-2">Brand Guide</h3>
                <p className="text-sm text-gray-600 mb-3">Usage guidelines PDF</p>
                <button className="btn-secondary w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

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
              handleComplete();
            } else {
              setCurrentStep(currentStep + 1);
            }
          }}
          disabled={
            (currentStep === 0 && !businessName) ||
            (currentStep === 1 && !selectedPalette) ||
            (currentStep === 2 && (!selectedLogo || !selectedFont))
          }
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
        </button>
      </div>
    </div>
  );
}