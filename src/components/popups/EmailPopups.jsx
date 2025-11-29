// src/components/popups/EmailPopups.jsx
import React from 'react';

/**
 * "Check your email" popup - Tüm roller için
 */
export const CheckEmailPopup = ({ show, onClose, email }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
        {/* Icon */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto flex items-center justify-center">
            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-black mb-4" style={{ fontFamily: 'Arial Black, sans-serif' }}>
          Check your email
        </h2>

        {/* Message */}
        <p className="text-gray-700 mb-6">
          We've sent a verification link to<br />
          <strong className="text-black">{email}</strong>
        </p>

        <p className="text-sm text-gray-600 mb-8">
          Click the link in the email to verify your account and complete your registration.
        </p>

        {/* OK Button */}
        <button
          onClick={onClose}
          className="bg-green-600 hover:bg-green-700 text-white font-black px-12 py-3 rounded-xl text-lg transition-all transform hover:scale-105"
          style={{ fontFamily: 'Arial Black, sans-serif' }}
        >
          OK
        </button>

        {/* Footer note */}
        <p className="text-xs text-gray-500 mt-6">
          Didn't receive the email? Check your spam folder.
        </p>
      </div>
    </div>
  );
};

/**
 * "Parent invitation sent" popup - Child kayıt olduğunda
 */
export const ParentInvitationSentPopup = ({ show, onClose, parentEmail, childName }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
        {/* Icon */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto flex items-center justify-center">
            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-black mb-4" style={{ fontFamily: 'Arial Black, sans-serif' }}>
          Parent invitation sent!
        </h2>

        {/* Message */}
        <p className="text-gray-700 mb-4">
          We've sent an approval request to your parent at:
        </p>
        <p className="text-black font-bold mb-6">{parentEmail}</p>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6 text-left">
          <p className="text-sm text-gray-700">
            <strong className="text-blue-700">📧 What happens next?</strong>
          </p>
          <ul className="text-sm text-gray-700 mt-2 space-y-1 list-disc list-inside">
            <li>Your parent will receive an email</li>
            <li>They need to create a Parent account</li>
            <li>Once approved, you can start playing!</li>
          </ul>
        </div>

        {/* OK Button */}
        <button
          onClick={onClose}
          className="bg-green-600 hover:bg-green-700 text-white font-black px-12 py-3 rounded-xl text-lg transition-all transform hover:scale-105"
          style={{ fontFamily: 'Arial Black, sans-serif' }}
        >
          OK
        </button>
      </div>
    </div>
  );
};

/**
 * "Request Sent!" popup - Expert approval request
 */
export const RequestSentPopup = ({ show, onClose }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
        {/* Icon */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full mx-auto flex items-center justify-center">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-black mb-4" style={{ fontFamily: 'Arial Black, sans-serif' }}>
          Request Sent!
        </h2>

        {/* Message */}
        <p className="text-gray-700 mb-6">
          Your request has been sent successfully. You'll be notified when it's approved.
        </p>

        {/* OK Button */}
        <button
          onClick={onClose}
          className="bg-green-600 hover:bg-green-700 text-white font-black px-12 py-3 rounded-xl text-lg transition-all transform hover:scale-105"
          style={{ fontFamily: 'Arial Black, sans-serif' }}
        >
          OK
        </button>
      </div>
    </div>
  );
};

/**
 * Error popup - Genel hata mesajları için
 */
export const ErrorPopup = ({ show, onClose, message, title = 'Oops!' }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
        {/* Icon */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-red-100 rounded-full mx-auto flex items-center justify-center">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-black mb-4 text-red-600" style={{ fontFamily: 'Arial Black, sans-serif' }}>
          {title}
        </h2>

        {/* Message */}
        <p className="text-gray-700 mb-8">
          {message}
        </p>

        {/* OK Button */}
        <button
          onClick={onClose}
          className="bg-red-600 hover:bg-red-700 text-white font-black px-12 py-3 rounded-xl text-lg transition-all transform hover:scale-105"
          style={{ fontFamily: 'Arial Black, sans-serif' }}
        >
          OK
        </button>
      </div>
    </div>
  );
};