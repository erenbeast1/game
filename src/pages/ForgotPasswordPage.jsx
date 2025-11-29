// src/pages/ForgotPasswordPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Görseller
import signInBackground from '../assets/sign-in.png';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email) {
      setError('Please enter your email address');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        'https://mini-talks.org/minitalks-api/auth/forgot-password.php',
        { email }
      );

      if (response.data.success) {
        setSuccess(true);
      } else {
        setError(response.data.message || 'Failed to send reset link');
      }
    } catch (err) {
      console.error('Forgot password error:', err);
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-xl relative">
          <img
            src={signInBackground}
            alt="Password Reset"
            className="w-full h-auto block"
          />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 py-6">
            <div className="bg-green-100 border-2 border-green-400 rounded-xl p-6 max-w-md text-center">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-black mb-3" style={{ fontFamily: 'Arial Black, sans-serif' }}>
                Check Your Email!
              </h2>
              <p className="text-gray-700 mb-4">
                If an account exists with <strong>{email}</strong>, we've sent password reset instructions.
              </p>
              <p className="text-sm text-gray-600 mb-6">
                The link will expire in 1 hour.
              </p>
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all"
                style={{ fontFamily: 'Arial Black, sans-serif' }}
              >
                Back to Login
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-xl relative">
        <img
          src={signInBackground}
          alt="Forgot Password"
          className="w-full h-auto block"
        />
        
        <div className="absolute inset-0 flex flex-col items-center px-10 pt-24 pb-6 overflow-y-auto">
          <h2
            className="text-2xl md:text-3xl font-black text-center mb-2"
            style={{ fontFamily: 'Arial Black, sans-serif' }}
          >
            Forgot Password?
          </h2>
          
          <p className="text-center text-xs text-gray-600 mb-4 max-w-md px-4">
            No worries! Enter your email address and we'll send you a link to reset your password.
          </p>

          {error && (
            <div className="w-full max-w-md bg-red-100 border-2 border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 text-center font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="w-full max-w-md px-4">
            <div className="mb-4">
              <label className="block font-bold text-xs mb-1">
                Email:
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full px-4 py-2 border-2 border-black rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                disabled={loading}
              />
            </div>

            <div className="flex flex-col gap-3 items-center">
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-2 bg-green-600 text-white rounded-xl font-black text-sm hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: 'Arial Black, sans-serif' }}
              >
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>

              <button
                type="button"
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:text-blue-800 font-semibold underline text-xs"
              >
                Back to Login
              </button>
            </div>
          </form>

          <p className="text-center text-[9px] text-gray-500 mt-4 leading-tight px-4">
            LEGO® is a trademark of the LEGO Group of companies which does not
            sponsor, authorize or endorse this site.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;