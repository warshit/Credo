import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { ArrowLeft, Shield, CheckCircle2, AlertCircle } from 'lucide-react';
import { resetUpiPin, getCurrentUser } from '../firebase';

interface ResetUpiPinProps {
  onBack: () => void;
  onSuccess: () => void;
}

export const ResetUpiPin: React.FC<ResetUpiPinProps> = ({ onBack, onSuccess }) => {
  const [formData, setFormData] = useState({
    newPin: '',
    confirmPin: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!formData.newPin || !formData.confirmPin) {
        setError('Please fill in all fields');
        setIsLoading(false);
        return;
      }

      if (formData.newPin.length !== 4) {
        setError('PIN must be exactly 4 digits');
        setIsLoading(false);
        return;
      }

      if (!/^\d{4}$/.test(formData.newPin)) {
        setError('PIN must contain only numbers');
        setIsLoading(false);
        return;
      }

      if (formData.newPin !== formData.confirmPin) {
        setError('PINs do not match');
        setIsLoading(false);
        return;
      }

      const currentUser = getCurrentUser();
      if (!currentUser) {
        setError('You must be logged in to reset your PIN');
        setIsLoading(false);
        return;
      }

      await resetUpiPin(currentUser.uid, formData.newPin);
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to reset UPI PIN');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-indigo-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Reset UPI PIN
          </h1>
          
          <p className="text-gray-600">
            Create a new 4-digit PIN for secure transactions.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl text-sm flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">Security Notice</p>
              <p className="text-xs mt-1">Choose a PIN that's easy for you to remember but hard for others to guess. Don't use obvious combinations like 1234 or your birth year.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              type="tel"
              maxLength={4}
              placeholder="New PIN"
              value={formData.newPin}
              onChange={(e) => setFormData({...formData, newPin: e.target.value.replace(/\D/g, '')})}
              className="text-center font-mono text-lg"
              disabled={isLoading}
            />
            <Input
              type="tel"
              maxLength={4}
              placeholder="Confirm PIN"
              value={formData.confirmPin}
              onChange={(e) => setFormData({...formData, confirmPin: e.target.value.replace(/\D/g, '')})}
              className="text-center font-mono text-lg"
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <Button fullWidth disabled={isLoading || !formData.newPin || !formData.confirmPin}>
            {isLoading ? 'Updating PIN...' : 'Update PIN'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Your new PIN will be required for all future transactions.
          </p>
        </div>
      </div>
    </div>
  );
};