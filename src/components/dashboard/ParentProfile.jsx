// src/components/dashboard/ParentProfile.jsx
import React, { useState } from 'react';
import axios from 'axios';

// PNG Assets
import changeAvatarBtn from '../../assets/profile/buttons/Change_Avatar_Buton.png';
import changeAvatarBtnHover from '../../assets/profile/buttons/Change_Avatar_Buton_Hover.png';
import changePasswordBtn from '../../assets/profile/buttons/Change_Password_Buton.png';
import changePasswordBtnHover from '../../assets/profile/buttons/Change_Password_Buton_Hover.png';
import saveChangesBtn from '../../assets/profile/buttons/Save_Changes_Buton.png';
import saveChangesBtnHover from '../../assets/profile/buttons/Save_Changes_Buton_Hover.png';

const ParentProfile = ({ user }) => {
  const [formData, setFormData] = useState({
    fullName: user.profile?.full_name || ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  // Button hover states
  const [avatarHover, setAvatarHover] = useState(false);
  const [passwordHover, setPasswordHover] = useState(false);
  const [saveHover, setSaveHover] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post(
        'https://mini-talks.org/minitalks-api/auth/update-parent-profile.php',
        {
          user_id: user.user_id,
          full_name: formData.fullName
        }
      );

      if (response.data.success) {
        setMessage('Profile updated successfully!');
      }
    } catch (error) {
      setMessage('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-5xl font-black mb-2" style={{ fontFamily: 'Arial Black, sans-serif' }}>
          PARENT PROFILE
        </h1>
        <p className="text-gray-600">Update your parent account information here.</p>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="flex gap-12">
        {/* Sol: Avatar */}
        <div className="flex flex-col items-center gap-4">
          {/* LEGO Avatar - Buraya PNG avatar gelecek */}
          <div className="w-72 h-72 bg-yellow-400 rounded-3xl flex items-center justify-center text-8xl border-4 border-black">
            😊
          </div>
          
          {/* Change Avatar Button - PNG */}
          <button
            onMouseEnter={() => setAvatarHover(true)}
            onMouseLeave={() => setAvatarHover(false)}
            className="transition-transform hover:scale-105"
          >
            <img 
              src={avatarHover ? changeAvatarBtnHover : changeAvatarBtn}
              alt="Change Avatar"
              className="h-12"
            />
          </button>
        </div>

        {/* Sağ: Form */}
        <div className="flex-1">
          {message && (
            <div className={`p-4 rounded-lg mb-6 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block font-black text-base mb-2">Full Name:</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-black rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Sam's Play Worlds"
              />
            </div>

            {/* Username - Read Only */}
            <div>
              <label className="block font-black text-base mb-2">Username:</label>
              <input
                type="text"
                value={`Parent ${user.profile?.full_name || 'Child\'s Name'} (read-only)`}
                disabled
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-base bg-gray-100 text-gray-500"
              />
            </div>

            {/* Email - Read Only */}
            <div>
              <label className="block font-black text-base mb-2">Email:</label>
              <input
                type="email"
                value={user.email || 'read-only'}
                disabled
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-base bg-gray-100 text-gray-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block font-black text-base mb-2">Password:</label>
              <div className="flex gap-4 items-center">
                <input
                  type="password"
                  value="••••••••"
                  disabled
                  className="flex-1 px-4 py-3 border-2 border-black rounded-xl text-base bg-white"
                />
                
                {/* Change Password Button - PNG */}
                <button
                  type="button"
                  onMouseEnter={() => setPasswordHover(true)}
                  onMouseLeave={() => setPasswordHover(false)}
                  className="transition-transform hover:scale-105"
                >
                  <img 
                    src={passwordHover ? changePasswordBtnHover : changePasswordBtn}
                    alt="Change Password"
                    className="h-12"
                  />
                </button>
              </div>
            </div>

            {/* Save Changes Button - PNG */}
            <div className="flex justify-center pt-4">
              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => setSaveHover(true)}
                onMouseLeave={() => setSaveHover(false)}
                className="transition-transform hover:scale-105 disabled:opacity-50"
              >
                <img 
                  src={saveHover ? saveChangesBtnHover : saveChangesBtn}
                  alt="Save Changes"
                  className="h-14"
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ParentProfile;
