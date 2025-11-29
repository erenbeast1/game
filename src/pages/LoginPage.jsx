// src/pages/LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// --- GÖRSELLER ---
import signInBackground from '../assets/sign-in.png';

import guestBtn from '../assets/Play as a quest Buton.png';
import guestBtnHover from '../assets/Play as a quest Buton_Hover.png';
import signInBtn from '../assets/Sign in Buton.png';
import signInBtnHover from '../assets/Sign in Buton_Hover.png';

// POPUP görselleri
import accountNotFoundBoard from '../assets/Account Not Found.png';
import okBtn from '../assets/Ok Buton.png';
import okBtnHover from '../assets/Ok Buton_Hover.png';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [guestHover, setGuestHover] = useState(false);
  const [signInHover, setSignInHover] = useState(false);

  // Play'den gelen kullanıcı için popup
  const [showNotLoggedPopup, setShowNotLoggedPopup] = useState(false);
  const [okHover, setOkHover] = useState(false);

  useEffect(() => {
    // kullanıcı zaten login ise
    if (user) {
      navigate('/play');
      return;
    }

    // URL'de ?from=play varsa popup aç
    const params = new URLSearchParams(location.search);
    if (params.get('from') === 'play') {
      setShowNotLoggedPopup(true);
    }
  }, [user, navigate, location.search]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      navigate('/play');
    } catch (err) {
      setError(
        err?.response?.data?.message || 'Login failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGuestMode = () => {
    navigate('/play?guest=true');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 relative">
      <div className="relative w-full max-w-[600px] aspect-[600/884]">
        {/* Arkaplan kart */}
        <img
          src={signInBackground}
          alt="Mini-Talks Sign in"
          className="absolute inset-0 w-full h-full object-contain"
        />

        {/* Kart içeriği */}
        <div className="absolute inset-0 flex flex-col items-center px-8 pt-40 pb-10">
          <h2
            className="text-4xl font-black mb-8 text-center"
            style={{ fontFamily: 'Arial Black, sans-serif' }}
          >
            Sign in
          </h2>

          {error && (
            <div className="w-full bg-red-100 border-2 border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 font-semibold text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm md:text-base font-bold text-black mb-1"
              >
                Email or username:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ornekmail@gmail.com"
                required
                className="w-full px-4 py-3 border-2 border-black rounded-xl text-base focus:outline-none focus:ring-4 focus:ring-blue-300"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm md:text-base font-bold text-black mb-1"
              >
                Password:
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="•••••••••••••••••••••••••"
                required
                className="w-full px-4 py-3 border-2 border-black rounded-xl text-base focus:outline-none focus:ring-4 focus:ring-blue-300"
              />
            </div>

            {/* Forgot password */}
            <div className="text-left">
              <Link
                to="/forgot-password"
                className="text-black underline font-semibold text-sm hover:text-gray-700"
              >
                Forgot password?
              </Link>
            </div>

            {/* Butonlar */}
            <div className="flex flex-col md:flex-row gap-4 pt-2 items-center md:items-stretch">
              {/* PLAY AS A GUEST */}
              <button
                type="button"
                onClick={handleGuestMode}
                onMouseEnter={() => setGuestHover(true)}
                onMouseLeave={() => setGuestHover(false)}
                className="flex-1 flex justify-center"
              >
                <img
                  src={guestHover ? guestBtnHover : guestBtn}
                  alt="Play as a guest"
                  className="h-12 md:h-14 w-auto"
                />
              </button>

              {/* SIGN IN */}
              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => setSignInHover(true)}
                onMouseLeave={() => setSignInHover(false)}
                className="flex-1 flex justify-center disabled:opacity-60"
              >
                <img
                  src={signInHover ? signInBtnHover : signInBtn}
                  alt="Sign in"
                  className="h-12 md:h-14 w-auto"
                />
              </button>
            </div>

            {/* Sign up link */}
            <div className="text-center pt-2 text-sm md:text-base">
              <span className="text-black font-semibold">
                Don’t have an account yet?{' '}
              </span>
              <Link
                to="/register"
                className="text-blue-600 font-black hover:underline"
              >
                Sign up
              </Link>
            </div>
          </form>

          {/* LEGO notu */}
          <p className="text-center text-[10px] text-gray-500 mt-6 leading-snug">
            LEGO® is a trademark of the LEGO Group of companies which does not
            sponsor, authorize or endorse this site.
          </p>
        </div>
      </div>

      {/* PLAY'den gelen kullanıcı için popup */}
      {showNotLoggedPopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="flex flex-col items-center">
            {/* Mavi pano */}
            <img
              src={accountNotFoundBoard}
              alt="Please sign in"
              className="w-[500px] max-w-[90vw]"
            />

            {/* OK tuğlası */}
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowNotLoggedPopup(false)}
                onMouseEnter={() => setOkHover(true)}
                onMouseLeave={() => setOkHover(false)}
              >
                <img
                  src={okHover ? okBtnHover : okBtn}
                  alt="OK"
                  className="h-10 w-auto"
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
