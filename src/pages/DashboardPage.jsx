// src/pages/DashboardPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Components
import ParentProfile from '../components/dashboard/ParentProfile';
import ParentMyMinis from '../components/dashboard/ParentMyMinis';
import BuilderProfile from '../components/dashboard/BuilderProfile';
import ExpertProfile from '../components/dashboard/ExpertProfile';
import ExpertMyMinis from '../components/dashboard/ExpertMyMinis';
import MiniProfile from '../components/dashboard/MiniProfile';
import MiniJourney from '../components/dashboard/MiniJourney';

// Assets
import logoImg from '../assets/logo.png';
import mainMenuBtn from '../assets/main-menu-btn.png';
import mainMenuBtnHover from '../assets/main-menu-btn-hover.png';
import profileIcon from '../assets/profile-icon.png';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [mainMenuHover, setMainMenuHover] = useState(false);

  if (!user) {
    navigate('/login');
    return null;
  }

  // Role'e göre tab yapılandırması
  const getTabsConfig = () => {
    switch (user.role) {
      case 'parent':
        return [
          { id: 'profile', label: 'PARENT PROFILE', component: ParentProfile },
          { id: 'myminis', label: 'MY MINI(S)', component: ParentMyMinis }
        ];
      case 'builder':
        return [
          { id: 'profile', label: 'BUILDER PROFILE', component: BuilderProfile },
          { id: 'creations', label: 'CREATIONS', component: () => <div className="text-center py-20">Creations - Coming Soon</div> }
        ];
      case 'expert':
        return [
          { id: 'profile', label: 'EXPERT PROFILE', component: ExpertProfile },
          { id: 'myminis', label: 'MY MINI(S)', component: ExpertMyMinis }
        ];
      case 'child':
        return [
          { id: 'profile', label: 'MINI PROFILE', component: MiniProfile },
          { id: 'journey', label: 'MINI JOURNEY', component: MiniJourney }
        ];
      default:
        return [{ id: 'profile', label: 'PROFILE', component: () => <div>Unknown role</div> }];
    }
  };

  const tabs = getTabsConfig();
  const ActiveComponent = tabs.find(t => t.id === activeTab)?.component || (() => null);

  // Role label
  const getRoleLabel = () => {
    switch (user.role) {
      case 'parent': return 'Parent';
      case 'builder': return 'Builder';
      case 'expert': return 'Expert';
      case 'child': return 'Mini';
      default: return user.role;
    }
  };

  // User display name
  const getUserDisplayName = () => {
    if (user.role === 'child') {
      return user.profile?.mini_name || 'Mini';
    }
    return user.profile?.full_name || user.profile?.username || 'User';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Tam PDF Tasarımına Uygun */}
      <div className="bg-white border-b-2 border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            
            {/* Sol: Main Menu + Logo */}
            <div className="flex items-center gap-6">
              {/* Main Menu Button - PNG */}
              <button
                onClick={() => navigate('/')}
                onMouseEnter={() => setMainMenuHover(true)}
                onMouseLeave={() => setMainMenuHover(false)}
                className="transition-transform hover:scale-105"
              >
                <img 
                  src={mainMenuHover ? mainMenuBtnHover : mainMenuBtn}
                  alt="Main menu"
                  className="h-12"
                />
              </button>
              
              {/* Logo - PNG */}
              <img 
                src={logoImg}
                alt="Mini-Talks"
                className="h-14"
              />
            </div>

            {/* Orta: Tab Navigation */}
            <div className="flex gap-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-8 py-3 font-black text-sm transition-all ${
                    activeTab === tab.id
                      ? 'bg-white border-b-4 border-black'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  style={{ 
                    fontFamily: 'Arial Black, sans-serif',
                    borderBottom: activeTab === tab.id ? '4px solid black' : 'none'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sağ: User Info - PDF Tasarımına Uygun */}
            <div className="flex items-center gap-3 bg-blue-600 text-white px-4 py-2 rounded-lg">
              <img 
                src={profileIcon}
                alt="Profile"
                className="w-10 h-10"
              />
              <div className="text-left">
                <div className="text-xs font-bold">{getRoleLabel()}</div>
                <div className="font-black text-sm">{getUserDisplayName()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <ActiveComponent user={user} />
      </div>
    </div>
  );
};

export default DashboardPage;
