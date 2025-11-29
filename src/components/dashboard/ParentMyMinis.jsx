// src/components/dashboard/ParentMyMinis.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// PNG Assets
import addMiniBtn from '../../assets/profile/buttons/Add_Mini_Buton.png';
import addMiniBtnHover from '../../assets/profile/buttons/Add_Mini_Buton_Hover.png';
import manageBtn from '../../assets/profile/buttons/Manage_Buton.png';
import manageBtnHover from '../../assets/profile/buttons/Manage_Buton_Hover.png';
import addExpertBtn from '../../assets/profile/buttons/Add_Expert_Buton.png';
import addExpertBtnHover from '../../assets/profile/buttons/Add_Expert_Buton_Hover.png';

const ParentMyMinis = ({ user }) => {
  const [minis, setMinis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [newMini, setNewMini] = useState({
    mini_name: '',
    age_range: '',
    email: ''
  });
  
  // Button hover states
  const [addMiniHover, setAddMiniHover] = useState(false);
  const [addExpertHover, setAddExpertHover] = useState(false);
  const [manageHoverIndex, setManageHoverIndex] = useState(null);

  useEffect(() => {
    fetchMinis();
  }, []);

  const fetchMinis = async () => {
    try {
      const response = await axios.get(
        `https://mini-talks.org/minitalks-api/auth/get-my-minis.php?parent_id=${user.user_id}`
      );
      
      if (response.data.success) {
        setMinis(response.data.data.all_minis || []);
      }
    } catch (error) {
      console.error('Failed to fetch minis:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMini = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post(
        'https://mini-talks.org/minitalks-api/auth/add-mini.php',
        {
          parent_id: user.user_id,
          mini_name: newMini.mini_name,
          age_range: newMini.age_range,
          email: newMini.email || null
        }
      );

      if (response.data.success) {
        setShowAddPopup(false);
        setNewMini({ mini_name: '', age_range: '', email: '' });
        fetchMinis();
      }
    } catch (error) {
      console.error('Failed to add mini:', error);
    }
  };

  const handleApprove = async (miniId, action) => {
    try {
      const response = await axios.post(
        'https://mini-talks.org/minitalks-api/auth/approve-mini.php',
        {
          parent_id: user.user_id,
          mini_id: miniId,
          action: action
        }
      );

      if (response.data.success) {
        fetchMinis();
      }
    } catch (error) {
      console.error('Failed to approve/reject mini:', error);
    }
  };

  const pendingMinis = minis.filter(m => m.parent_approval_status === 'pending');
  const approvedMinis = minis.filter(m => m.parent_approval_status === 'approved');

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-black mb-2" style={{ fontFamily: 'Arial Black, sans-serif' }}>
            MY MINI(S)
          </h1>
        </div>
        
        {/* Add Mini Button - PNG */}
        <button
          onClick={() => setShowAddPopup(true)}
          onMouseEnter={() => setAddMiniHover(true)}
          onMouseLeave={() => setAddMiniHover(false)}
          className="transition-transform hover:scale-105"
        >
          <img 
            src={addMiniHover ? addMiniBtnHover : addMiniBtn}
            alt="Add Mini"
            className="h-12"
          />
        </button>
      </div>

      {/* Connected Mini(s) Section */}
      <div>
        <h2 className="text-2xl font-black mb-2">Connected Mini(s):</h2>
        <p className="text-gray-600 mb-6">Manage your Mini(s) and track their Mini-Talks journey.</p>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : approvedMinis.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No connected Minis yet. Click "Add Mini" to get started!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approvedMinis.map((mini, index) => (
              <div
                key={mini.mini_id}
                className={`rounded-2xl p-6 border-4 ${
                  index === 0 ? 'bg-blue-600 text-white border-blue-800' : 'bg-white border-black'
                }`}
              >
                <div className="flex items-center gap-6 mb-4">
                  {/* LEGO Head */}
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl border-4 ${
                    index === 0 ? 'bg-white border-blue-800' : 'bg-yellow-400 border-black'
                  }`}>
                    😊
                  </div>
                  
                  <div className="flex-1">
                    <div className="font-black text-2xl mb-1">{mini.mini_name}</div>
                    <div className={`text-sm ${index === 0 ? 'text-blue-100' : 'text-gray-600'}`}>
                      {mini.age_range}
                    </div>
                  </div>
                </div>
                
                {/* Manage Button - PNG */}
                <button
                  onMouseEnter={() => setManageHoverIndex(index)}
                  onMouseLeave={() => setManageHoverIndex(null)}
                  className="transition-transform hover:scale-105"
                >
                  <img 
                    src={manageHoverIndex === index ? manageBtnHover : manageBtn}
                    alt="Manage"
                    className="h-11"
                  />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Connected Expert Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black mb-2">Connected Expert:</h2>
            <p className="text-gray-600">
              Experts connected to your Mini can help guide their progress, always with your permission and control.
            </p>
          </div>
          
          {/* Add Expert Button - PNG */}
          <button
            onMouseEnter={() => setAddExpertHover(true)}
            onMouseLeave={() => setAddExpertHover(false)}
            className="transition-transform hover:scale-105"
          >
            <img 
              src={addExpertHover ? addExpertBtnHover : addExpertBtn}
              alt="Add Expert"
              className="h-12"
            />
          </button>
        </div>

        {/* Expert Card */}
        <div className="bg-white rounded-2xl p-6 border-4 border-black">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-4xl border-4 border-black">
              😊
            </div>
            <div>
              <div className="font-black text-xl">Expert Username</div>
              <div className="text-sm text-gray-600">Psychologist</div>
              <div className="text-sm text-gray-600">ABC Center</div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Mini Popup */}
      {showAddPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full border-4 border-red-600">
            <h3 className="text-4xl font-black mb-3 text-center" style={{ fontFamily: 'Arial Black, sans-serif' }}>
              Create Mini Profile
            </h3>
            <p className="text-center text-gray-600 mb-6">
              Set up your child's Mini to start playing together.
            </p>

            {/* LEGO Avatar */}
            <div className="flex justify-center mb-6">
              <div className="w-32 h-32 bg-yellow-400 rounded-full flex items-center justify-center text-6xl border-4 border-black">
                😊
              </div>
            </div>

            <form onSubmit={handleAddMini} className="space-y-5">
              <div>
                <label className="block font-black text-sm mb-2">Mini Name:</label>
                <input
                  type="text"
                  value={newMini.mini_name}
                  onChange={(e) => setNewMini({ ...newMini, mini_name: e.target.value })}
                  placeholder="Enter a nickname (e.g. Mini-Alp)"
                  className="w-full px-4 py-3 border-2 border-black rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block font-black text-sm mb-2">Select your child's age range:</label>
                <div className="grid grid-cols-4 gap-3">
                  {['4-6', '7-9', '10-12', '13-17'].map(age => (
                    <button
                      key={age}
                      type="button"
                      onClick={() => setNewMini({ ...newMini, age_range: age })}
                      className={`py-3 border-2 rounded-lg font-bold transition-all ${
                        newMini.age_range === age
                          ? 'bg-blue-600 text-white border-blue-800'
                          : 'bg-white border-black hover:bg-gray-100'
                      }`}
                    >
                      {age}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  type="button"
                  onClick={() => setShowAddPopup(false)}
                  className="flex-1 py-3 bg-gray-200 text-black rounded-xl font-black hover:bg-gray-300 border-2 border-black"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={!newMini.mini_name || !newMini.age_range}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-black hover:bg-blue-700 border-2 border-black disabled:opacity-50"
                >
                  ADD MINI
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParentMyMinis;
