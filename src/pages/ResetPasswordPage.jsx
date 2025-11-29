// src/pages/ResetPasswordPage.jsx
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

// Görseller
import signInBackground from '../assets/sign-in.png';

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!newPassword || !confirmPassword) {
      setError('Please fill in both password fields');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        'https://mini-talks.org/minitalks-api/auth/reset-password.php',
        {
          token,
          new_password: newPassword,
          confirm_password: confirmPassword
        }
      );

      if (response.data.success) {
        setSuccess(true);
        // 2 saniye sonra login'e yönlendir
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(response.data.message || 'Failed to reset password');
      }
    } catch (err) {
      console.error('Reset password error:', err);
      if (err.response?.data?.expired) {
        setError('This reset link has expired. Please request a new one.');
      } else {
        setError(err.response?.data?.message || 'Connection error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="w-full max-w-xl relative">
          <img
            src={signInBackground}
            alt="Invalid Link"
            className="w-full h-auto block"
          />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
            <div className="bg-red-100 border-2 border-red-400 rounded-xl p-6 max-w-md text-center">
              <div className="text-6xl mb-4">❌</div>
              <h2 className="text-2xl font-black mb-3" style={{ fontFamily: 'Arial Black, sans-serif' }}>
                Invalid Reset Link
              </h2>
              <p className="text-gray-700 mb-6">
                This password reset link is invalid or has been used.
              </p>
              <button
                onClick={() => navigate('/forgot-password')}
                className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all"
                style={{ fontFamily: 'Arial Black, sans-serif' }}
              >
                Request New Link
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="w-full max-w-xl relative">
          <img
            src={signInBackground}
            alt="Success"
            className="w-full h-auto block"
          />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
            <div className="bg-green-100 border-2 border-green-400 rounded-xl p-6 max-w-md text-center">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-black mb-3" style={{ fontFamily: 'Arial Black, sans-serif' }}>
                Password Reset!
              </h2>
              <p className="text-gray-700 mb-6">
                Your password has been successfully reset. You can now log in with your new password.
              </p>
              <p className="text-sm text-gray-600">
                Redirecting to login...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-xl relative">
        <img
          src={signInBackground}
          alt="Reset Password"
          className="w-full h-auto block"
        />
        
        <div className="absolute inset-0 flex flex-col items-center px-10 pt-32 pb-10">
          <h2
            className="text-3xl md:text-4xl font-black text-center mb-3"
            style={{ fontFamily: 'Arial Black, sans-serif' }}
          >
            Reset Password
          </h2>
          
          <p className="text-center text-sm text-gray-600 mb-6 max-w-md">
            Create a new password for your Mini-Talks account.
          </p>

          {error && (
            <div className="w-full max-w-md bg-red-100 border-2 border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 text-center font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <div className="mb-4">
              <label className="block font-bold text-sm mb-2">
                New Password:
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-4 py-3 border-2 border-black rounded-xl text-base focus:outline-none focus:ring-4 focus:ring-blue-300"
                disabled={loading}
                minLength={6}
              />
            </div>

            <div className="mb-6">
              <label className="block font-bold text-sm mb-2">
                Confirm Password:
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full px-4 py-3 border-2 border-black rounded-xl text-base focus:outline-none focus:ring-4 focus:ring-blue-300"
                disabled={loading}
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-3 bg-green-600 text-white rounded-xl font-black text-base hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: 'Arial Black, sans-serif' }}
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>

          <p className="text-center text-[10px] text-gray-500 mt-8 leading-snug">
            LEGO® is a trademark of the LEGO Group of companies which does not
            sponsor, authorize or endorse this site.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;