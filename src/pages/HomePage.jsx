// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// ---- GÖRSELLER ----
import logoHorizontal from '../assets/Logo-Yatay.png';

import playBtn from '../assets/Play Buton.png';
import playBtnHover from '../assets/Play Buton_Hover.png';

import aboutBtn from '../assets/About Buton.png';
import aboutBtnHover from '../assets/About Buton_Hover.png';

import settingsBtn from '../assets/Settings Buton.png';
import settingsBtnHover from '../assets/Settings Buton_Hover.png';

import myProfileBtn from '../assets/Ane Menu My Profile Buton.png';
import signInBtn from '../assets/Ane Menu Sign In Buton.png';

const HomePage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // hover state’leri
  const [playHover, setPlayHover] = useState(false);
  const [aboutHover, setAboutHover] = useState(false);
  const [settingsHover, setSettingsHover] = useState(false);

  // guest popup ve profil dropdown
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // login’li kullanıcı ana sayfada kalsın istiyorsan bu useEffect’i silebilirsin
  useEffect(() => {
    // user varsa istersen otomatik /dashboard’a yönlendirebilirsin
    // navigate('/dashboard');
  }, [user]);

  const handlePlayClick = () => {
    if (user) {
      // login’liyse direkt oyuna
      navigate('/play');
    } else {
      // login değilse guest popup
      setShowGuestModal(true);
    }
  };

  const handleGuestConfirm = () => {
    setShowGuestModal(false);
    // Guest mode ile oyuna gir
    navigate('/play?guest=true');
  };

  const handleGuestCancel = () => {
    setShowGuestModal(false);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 relative">
      {/* Sağ üst: Sign in / My Profile */}
      <div className="absolute top-8 right-8">
        {user ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <img
                src={myProfileBtn}
                alt="My Profile"
                className="h-16 w-auto"
              />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg text-sm min-w-[180px]">
                <div className="px-4 py-2 font-bold border-b border-gray-100">
                  {/* PDF’teki gibi role + username gösterebilirsin */}
                  {user.role || 'Role'} - {user.username || user.email}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    navigate('/profile');
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Mini Profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    navigate('/journey');
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Mini Journey
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    logout && logout();
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 font-semibold"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/login')}
          >
            <img
              src={signInBtn}
              alt="Sign in"
              className="h-16 w-auto"
            />
          </button>
        )}
      </div>

      {/* Orta: Logo + tuğla butonlar */}
      <div className="w-full max-w-6xl flex flex-col items-center">
        {/* Logo */}
        <img
          src={logoHorizontal}
          alt="Mini-Talks"
          className="w-full max-w-2xl mb-16"
        />

        {/* Tuğla butonlar */}
        <div className="flex flex-wrap justify-center gap-12">
          {/* PLAY */}
          <button
            type="button"
            onClick={handlePlayClick}
            onMouseEnter={() => setPlayHover(true)}
            onMouseLeave={() => setPlayHover(false)}
          >
            <img
              src={playHover ? playBtnHover : playBtn}
              alt="Play"
              className="w-[280px] h-auto"
            />
          </button>

          {/* ABOUT */}
          <button
            type="button"
            onClick={() => navigate('/about')}
            onMouseEnter={() => setAboutHover(true)}
            onMouseLeave={() => setAboutHover(false)}
          >
            <img
              src={aboutHover ? aboutBtnHover : aboutBtn}
              alt="About"
              className="w-[280px] h-auto"
            />
          </button>

          {/* SETTINGS */}
          <button
            type="button"
            onClick={() => navigate('/settings')}
            onMouseEnter={() => setSettingsHover(true)}
            onMouseLeave={() => setSettingsHover(false)}
          >
            <img
              src={settingsHover ? settingsBtnHover : settingsBtn}
              alt="Settings"
              className="w-[280px] h-auto"
            />
          </button>
        </div>

        {/* Alt LEGO® notu */}
        <p className="text-center text-sm text-gray-500 mt-24">
          LEGO® is a trademark of the LEGO Group of companies which does not sponsor,
          authorize or endorse this site.
        </p>
      </div>

      {/* Guest mode popup */}
      {showGuestModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl border-8 border-blue-600 max-w-md w-full mx-4 p-8 text-center shadow-2xl">
            <h2
              className="text-2xl font-black mb-4"
              style={{ fontFamily: 'Arial Black, sans-serif' }}
            >
              Play as a Guest?
            </h2>
            <p className="mb-6 text-sm font-semibold">
              If you continue as a guest, your progress will not be saved.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                type="button"
                onClick={handleGuestCancel}
                className="px-6 py-3 rounded-2xl border-2 border-gray-400 font-bold hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleGuestConfirm}
                className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-black hover:bg-blue-700"
              >
                Continue as Guest
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
