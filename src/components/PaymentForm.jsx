import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { ArrowLeft, Check, CreditCard } from 'lucide-react';

export default function PaymentForm({ plan, onBack }) {
  const [email, setEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [processing, setProcessing] = useState(false);
  const { dispatch } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      // Create user and set subscription
      dispatch({ 
        type: 'SET_USER', 
        payload: { 
          userId: Date.now().toString(), 
          email,
          businessName: '',
          brandAssets: null,
          websiteConfig: null,
          legalDocsStatus: 'pending',
          marketingAssetsGenerated: false
        } 
      });
      dispatch({ type: 'SET_SUBSCRIPTION', payload: plan.name.toLowerCase() });
      navigate('/onboarding');
    }, 2000);
  };

  return (
    <div className="max-w-4xl w-full mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Plan Summary */}
        <div className="card">
          <button 
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to plans
          </button>

          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
          
          <div className="border border-border rounded-lg p-4 mb-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-medium">{plan.name} Plan</h4>
                <p className="text-sm text-gray-600">{plan.description}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold">${plan.price}/mo</div>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <h5 className="font-medium text-gray-900">Included features:</h5>
            {plan.features.map((feature, index) => (
              <div key={index} className="flex items-center">
                <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total per month</span>
              <span className="text-xl font-bold">${plan.price}</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Cancel anytime. No long-term contracts.
            </p>
          </div>
        </div>

        {/* Payment Form */}
        <div className="card">
          <div className="flex items-center mb-6">
            <CreditCard className="w-6 h-6 text-primary mr-3" />
            <h3 className="text-xl font-semibold">Payment Details</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                required
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 '))}
                className="input-field"
                required
                placeholder="1234 5678 9012 3456"
                maxLength="19"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2'))}
                  className="input-field"
                  required
                  placeholder="MM/YY"
                  maxLength="5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                  className="input-field"
                  required
                  placeholder="123"
                  maxLength="4"
                />
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <button 
                type="submit" 
                disabled={processing}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processing ? 'Processing...' : `Start ${plan.name} Plan - $${plan.price}/mo`}
              </button>
              
              <p className="text-xs text-gray-500 mt-3 text-center">
                By subscribing, you agree to our Terms of Service and Privacy Policy.
                Your subscription will auto-renew monthly.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}