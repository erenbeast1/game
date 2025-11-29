import React, { useState } from 'react';
import changeAvatarBtn from '../../assets/profile/buttons/Change_Avatar_Buton.png';
import changeAvatarBtnHover from '../../assets/profile/buttons/Change_Avatar_Buton_Hover.png';
import saveChangesBtn from '../../assets/profile/buttons/Save_Changes_Buton.png';
import saveChangesBtnHover from '../../assets/profile/buttons/Save_Changes_Buton_Hover.png';
const MiniProfile = ({ user }) => {
  const [avatarHover, setAvatarHover] = useState(false);
  const [saveHover, setSaveHover] = useState(false);
  return (<div className="bg-white"><div className="mb-8"><h1 className="text-5xl font-black mb-2">MINI PROFILE</h1><p className="text-gray-600">Give your Mini a name and a cool new look!</p></div><div className="flex gap-12"><div className="flex flex-col items-center gap-4"><div className="w-72 h-72 bg-yellow-400 rounded-3xl flex items-center justify-center text-8xl border-4 border-black">😊</div><button onMouseEnter={() => setAvatarHover(true)} onMouseLeave={() => setAvatarHover(false)} className="transition-transform hover:scale-105"><img src={avatarHover ? changeAvatarBtnHover : changeAvatarBtn} alt="Change Avatar" className="h-12" /></button></div><div className="flex-1"><form className="space-y-6"><div><label className="block font-black text-base mb-2">Mini Name:</label><input type="text" value={user.profile?.mini_name || 'Sam\'s Play Worlds'} className="w-full px-4 py-3 border-2 border-black rounded-xl" /></div><div className="flex justify-center pt-4"><button type="submit" onMouseEnter={() => setSaveHover(true)} onMouseLeave={() => setSaveHover(false)} className="transition-transform hover:scale-105"><img src={saveHover ? saveChangesBtnHover : saveChangesBtn} alt="Save Changes" className="h-14" /></button></div></form></div></div></div>);
};
export default MiniProfile;
