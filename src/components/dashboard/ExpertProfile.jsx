// src/components/dashboard/ExpertProfile.jsx
import React, { useState } from 'react';
import changeAvatarBtn from '../../assets/profile/buttons/Change_Avatar_Buton.png';
import changeAvatarBtnHover from '../../assets/profile/buttons/Change_Avatar_Buton_Hover.png';
import changePasswordBtn from '../../assets/profile/buttons/Change_Password_Buton.png';
import changePasswordBtnHover from '../../assets/profile/buttons/Change_Password_Buton_Hover.png';
import saveChangesBtn from '../../assets/profile/buttons/Save_Changes_Buton.png';
import saveChangesBtnHover from '../../assets/profile/buttons/Save_Changes_Buton_Hover.png';

const ExpertProfile = ({ user }) => {
  const [formData, setFormData] = useState({
    fullName: user.profile?.full_name || '',
    profession: user.profile?.profession || '',
    organization: user.profile?.organization || ''
  });
  
  const [avatarHover, setAvatarHover] = useState(false);
  const [passwordHover, setPasswordHover] = useState(false);
  const [saveHover, setSaveHover] = useState(false);

  return (
    <div className="bg-white">
      <div className="mb-8">
        <h1 className="text-5xl font-black mb-2" style={{ fontFamily: 'Arial Black, sans-serif' }}>EXPERT PROFILE</h1>
        <p className="text-gray-600">Update your expert account information here.</p>
      </div>
      <div className="flex gap-12">
        <div className="flex flex-col items-center gap-4">
          <div className="w-72 h-72 bg-yellow-400 rounded-3xl flex items-center justify-center text-8xl border-4 border-black">😊</div>
          <button onMouseEnter={() => setAvatarHover(true)} onMouseLeave={() => setAvatarHover(false)} className="transition-transform hover:scale-105">
            <img src={avatarHover ? changeAvatarBtnHover : changeAvatarBtn} alt="Change Avatar" className="h-12" />
          </button>
        </div>
        <div className="flex-1">
          <form className="space-y-6">
            <div><label className="block font-black text-base mb-2">Full Name:</label><input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-4 py-3 border-2 border-black rounded-xl" /></div>
            <div><label className="block font-black text-base mb-2">Profession / Title:</label><input type="text" value={formData.profession} onChange={(e) => setFormData({...formData, profession: e.target.value})} className="w-full px-4 py-3 border-2 border-black rounded-xl" placeholder="Psychologist" /></div>
            <div><label className="block font-black text-base mb-2">Organization:</label><input type="text" value={formData.organization} onChange={(e) => setFormData({...formData, organization: e.target.value})} className="w-full px-4 py-3 border-2 border-black rounded-xl" /></div>
            <div><label className="block font-black text-base mb-2">Username:</label><input type="text" value={user.profile?.username || 'minitalks1'} disabled className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl bg-gray-100 text-gray-500" /></div>
            <div><label className="block font-black text-base mb-2">Email:</label><input type="email" value={user.email} disabled className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl bg-gray-100 text-gray-500" /></div>
            <div><label className="block font-black text-base mb-2">Password:</label><div className="flex gap-4 items-center"><input type="password" value="••••••••" disabled className="flex-1 px-4 py-3 border-2 border-black rounded-xl" /><button type="button" onMouseEnter={() => setPasswordHover(true)} onMouseLeave={() => setPasswordHover(false)} className="transition-transform hover:scale-105"><img src={passwordHover ? changePasswordBtnHover : changePasswordBtn} alt="Change Password" className="h-12" /></button></div></div>
            <div className="flex justify-center pt-4"><button type="submit" onMouseEnter={() => setSaveHover(true)} onMouseLeave={() => setSaveHover(false)} className="transition-transform hover:scale-105"><img src={saveHover ? saveChangesBtnHover : saveChangesBtn} alt="Save Changes" className="h-14" /></button></div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default ExpertProfile;
