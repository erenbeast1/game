// src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { CheckEmailPopup, ParentInvitationSentPopup, ErrorPopup } from '../components/popups/EmailPopups';

// --- GÖRSELLER ---
import signInBackground from '../assets/sign-in.png';
import registerBackground from '../assets/Create Builder Account Background.png';

import signUpBtn from '../assets/Builder Sign Up Buton.png';
import signUpBtnHover from '../assets/Builder Sign Up Buton_Hover.png';
import cancelBtn from '../assets/Builder Cancel Buton.png';
import cancelBtnHover from '../assets/Builder Cancel Buton_Hover.png';

// Ortak form başlangıç state'i
const initialFormData = {
  fullName: '',
  username: '',
  email: '',
  parentEmail: '',
  organization: '',
  password: '',
  confirmPassword: '',
  ageGroup: '',
  acceptTerms: false,
  confirmAdult: false,
  parentPermission: false,
};

const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { register } = useAuth();

  // Dışarıdan sabit rol ile geldiysek (ör: sadece builder kaydı)
  const roleTypeFromState = location.state?.roleType || null;

  // step: 1 = rol seçme, 2 = detaylı form
  const [step, setStep] = useState(roleTypeFromState ? 2 : 1);

  // formun çalıştığı gerçek rol
  const [roleType, setRoleType] = useState(roleTypeFromState || null);

  // rol seçme ekranındaki geçici seçim
  const [selectedRole, setSelectedRole] = useState(roleTypeFromState || null);

  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const [signHover, setSignHover] = useState(false);
  const [cancelHover, setCancelHover] = useState(false);

  // ---- POPUP STATE'LERİ ----
  const [showCheckEmailPopup, setShowCheckEmailPopup] = useState(false);
  const [showParentInvitationPopup, setShowParentInvitationPopup] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Rol seçenekleri – PDF'teki akışa göre
  const roleChoices = [
    {
      id: 'child',
      title: 'Child',
      description: 'Play and practice Mini-Talks activities.',
    },
    {
      id: 'parent',
      title: 'Parent',
      description: "Manage and guide your child's experience.",
    },
    {
      id: 'expert',
      title: 'Expert',
      description: "Support children's progress with parent approval.",
    },
    {
      id: 'builder',
      title: 'Builder',
      description: 'Enjoy creative, real-life scenes as an adult player.',
    },
  ];

  // ---------- ADIM 1: Rol seçimi ----------
  if (step === 1) {
    const handleContinueFromRole = () => {
      if (!selectedRole) return;
      setRoleType(selectedRole);          // form bu role göre açılacak
      setFormData(initialFormData);      // formu temizle
      setError('');
      setSuccess('');
      setStep(2);                        // detay ekranına geç
    };

    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="w-full max-w-xl relative">
          <img
            src={signInBackground}
            alt="Create Mini-Talks Account"
            className="w-full h-auto block"
          />

          <div className="absolute inset-0 flex flex-col items-center px-10 pt-40 pb-10">
            <h2
              className="text-3xl md:text-4xl font-black text-center mb-3"
              style={{ fontFamily: 'Arial Black, sans-serif' }}
            >
              Create Your Mini-Talks Account
            </h2>

            <p className="text-center text-sm mb-6">
              Choose your role to get started.
              <br />
              <span className="text-xs">
                (Select the option that best describes you.)
              </span>
            </p>

            <div className="w-full space-y-3 mb-6">
              {roleChoices.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => {
                    setSelectedRole(role.id); // sadece seçim işareti
                    setError('');
                    setSuccess('');
                  }}
                  className={`w-full text-left rounded-xl border-2 px-4 py-3 transition-all ${
                    selectedRole === role.id
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-black bg-white hover:bg-blue-50'
                  }`}
                >
                  <div
                    className="font-black text-base"
                    style={{ fontFamily: 'Arial Black, sans-serif' }}
                  >
                    {role.title}
                  </div>
                  <div className="text-xs mt-1">{role.description}</div>
                </button>
              ))}
            </div>

            {/* CONTINUE butonu – sadece rol seçildiyse aktif */}
            <button
              type="button"
              onClick={handleContinueFromRole}
              disabled={!selectedRole}
              className={`mt-2 px-10 py-3 rounded-xl font-black text-sm border-4 border-green-700 transition-all ${
                selectedRole
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
              }`}
              style={{ fontFamily: 'Arial Black, sans-serif' }}
            >
              CONTINUE
            </button>

            <p className="text-center text-[10px] text-gray-500 mt-6 leading-snug">
              LEGO® is a trademark of the LEGO Group of companies which does not
              sponsor, authorize or endorse this site.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ---------- ADIM 2: Detaylı kayıt formu ----------

  const roleConfig = {
    child: {
      title: 'Create Your Mini Account',
      description:
        'A parent must approve your account before you start playing.',
      submitText: 'SEND PARENTS REQUEST',
    },
    parent: {
      title: 'Create Your Parent Account',
      description:
        'After signing up, you can add your child as a Mini to start playing together.',
      submitText: 'SIGN UP',
    },
    builder: {
      title: 'Create Your Builder Account',
      description:
        'We believe creativity and play have no age. Build, customize, and bring stories to life!',
      submitText: 'SIGN UP',
    },
    expert: {
      title: 'Create Your Expert Account',
      description:
        'Use this account to connect with parents and support children in their Mini-Talks journey.',
      submitText: 'SIGN UP',
    },
  };

  const currentRole = roleConfig[roleType];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setError('');
    setSuccess('');
  };

  const handleSelectAge = (value) => {
    setFormData((prev) => ({ ...prev, ageGroup: value }));
    setError('');
  };

  // --- VALIDATION: DB şemasına göre zorunluluklar ---
  const validate = () => {
    // Ortak zorunlu alanlar
    if (!formData.email) return 'Email is required.';
    if (!formData.password || !formData.confirmPassword)
      return 'Password and confirmation are required.';
    if (formData.password !== formData.confirmPassword)
      return 'Passwords do not match.';

    // fullName: tüm roller için profilde kullanılıyor
    if (!formData.fullName) return 'Full name / Mini name is required.';

    if (roleType === 'child') {
      if (!formData.parentEmail) return "Parent's email is required.";
      if (!formData.ageGroup) return 'Please choose your age group.';
      if (!formData.parentPermission)
        return "You must confirm that you have your parent's permission.";
    }

    if (roleType === 'builder') {
      if (!formData.username)
        return 'Username is required for Builder accounts.';
      if (!formData.ageGroup) return 'Please choose your age group.';
      if (!formData.confirmAdult)
        return 'You must confirm that you are 18 or older.';
      if (!formData.acceptTerms)
        return 'You must accept the Privacy Policy and Terms of Use.';
    }

    if (roleType === 'parent') {
      if (!formData.confirmAdult)
        return 'You must confirm you are over 18 or a legal guardian.';
      if (!formData.acceptTerms)
        return 'You must accept the Privacy Policy and Terms of Use.';
    }

    if (roleType === 'expert') {
      if (!formData.username)
        return 'Username is required for Expert accounts.';
      if (!formData.organization)
        return 'Organization is required for Expert accounts.';
      if (!formData.acceptTerms)
        return 'You must accept the Privacy Policy and Terms of Use.';
    }

    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      // Backend'e DB şemasına uygun payload
      const response = await register({
        email: formData.email,
        password: formData.password,
        role_type: roleType,            // child | parent | expert | builder
        full_name: formData.fullName,
        username: formData.username,
        parent_email: formData.parentEmail,
        organization: formData.organization,
        age_group: formData.ageGroup,   // ENUM alanlarıyla uyumlu
      });

      // Başarılı - Popup'ları göster
      if (roleType === 'child') {
        // Child ise → Parent invitation popup + Check email popup
        setShowParentInvitationPopup(true);
      } else {
        // Diğer roller → Sadece check email popup
        setShowCheckEmailPopup(true);
      }

    } catch (err) {
      console.log("REGISTER ERROR:", err?.response?.data || err);

      const errorMsg = err?.response?.data?.message ||
                      err?.response?.data?.error ||
                      'Registration failed. Please try again.';
      
      setErrorMessage(errorMsg);
      setShowErrorPopup(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (roleTypeFromState) {
      // Dışarıdan sabit rol ile geldiysek (örn: "signup as builder") → login'e dön
      navigate('/login');
    } else {
      // Yoksa rol seçme ekranına geri dön
      setStep(1);
      setRoleType(null);
      setSelectedRole(null);
      setFormData(initialFormData);
      setError('');
      setSuccess('');
    }
  };

  const handlePopupClose = () => {
    setShowCheckEmailPopup(false);
    setShowParentInvitationPopup(false);
    setShowErrorPopup(false);
    
    // Popup kapanınca login'e yönlendir
    setTimeout(() => {
      navigate('/login');
    }, 300);
  };

  const inputClass =
    'w-full px-4 py-3 border-2 border-black rounded-xl text-base focus:outline-none focus:ring-4 focus:ring-blue-300';

  // ---- Rol bazlı alanlar ----
  const renderFields = () => {
    if (roleType === 'child') {
      return (
        <>
          {/* Mini Name & Age group */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-sm mb-1">Mini Name:</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Mini-Name"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-bold text-sm mb-1">
                Choose your age group:
              </label>
              <div className="flex flex-wrap gap-3 mt-2 text-sm font-bold">
                {['4-6', '7-9', '10-12', '13-17'].map((age) => (
                  <button
                    key={age}
                    type="button"
                    onClick={() => handleSelectAge(age)}
                    className={`px-3 py-1 border-2 rounded-lg ${
                      formData.ageGroup === age
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'border-black'
                    }`}
                  >
                    {age}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Email & Parent's Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block font-bold text-sm mb-1">Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="child@email.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-bold text-sm mb-1">
                Parent&apos;s Email:
              </label>
              <input
                type="email"
                name="parentEmail"
                value={formData.parentEmail}
                onChange={handleChange}
                placeholder="parent@email.com"
                className={inputClass}
              />
            </div>
          </div>
        </>
      );
    }

    if (roleType === 'parent') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-sm mb-1">Full Name:</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="parent@email.com"
              className={inputClass}
            />
          </div>
        </div>
      );
    }

    if (roleType === 'builder') {
      return (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-sm mb-1">Full Name:</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-bold text-sm mb-1">Username:</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="minitalks123"
                className={inputClass}
              />
            </div>
          </div>

          {/* Email & Age group */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block font-bold text-sm mb-1">Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@email.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-bold text-sm mb-1">
                Choose your age group:
              </label>
              <div className="flex flex-wrap gap-2 mt-2 text-sm font-bold">
                {['18-24', '25-34', '35-44', '45+'].map((age) => (
                  <button
                    key={age}
                    type="button"
                    onClick={() => handleSelectAge(age)}
                    className={`px-3 py-1 border-2 rounded-lg ${
                      formData.ageGroup === age
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'border-black'
                    }`}
                  >
                    {age}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      );
    }

    // expert
    return (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-sm mb-1">Full Name:</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">Username:</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="minitalks1"
              className={inputClass}
            />
          </div>
        </div>

        {/* Email & Organization */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block font-bold text-sm mb-1">Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="expert@email.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">
              Organization:
            </label>
            <input
              type="text"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              placeholder="Your organization"
              className={inputClass}
            />
          </div>
        </div>
      </>
    );
  };

  const renderPasswordFields = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      <div>
        <label className="block font-bold text-sm mb-1">Password:</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="****************"
          className={inputClass}
        />
      </div>
      <div>
        <label className="block font-bold text-sm mb-1">
          Confirm Password:
        </label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="****************"
          className={inputClass}
        />
      </div>
    </div>
  );

  const renderCheckboxes = () => {
    if (roleType === 'child') {
      return (
        <div className="mt-4 space-y-2 text-sm">
          <p className="text-gray-800">
            A parent must approve your account before you start playing. We'll
            send them a message to keep you safe online.
          </p>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              name="parentPermission"
              checked={formData.parentPermission}
              onChange={handleChange}
              className="mt-1"
            />
            <span className="font-bold">
              I have my parent&apos;s permission to create this account.
            </span>
          </label>
        </div>
      );
    }

    if (roleType === 'parent') {
      return (
        <div className="mt-4 space-y-2 text-sm">
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
              className="mt-1"
            />
            <span className="font-bold">
              I accept the Privacy Policy and Terms of Use.
            </span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              name="confirmAdult"
              checked={formData.confirmAdult}
              onChange={handleChange}
              className="mt-1"
            />
            <span className="font-bold">
              I am over 18 years old or a legal guardian.
            </span>
          </label>
        </div>
      );
    }

    if (roleType === 'builder') {
      return (
        <div className="mt-4 space-y-2 text-sm">
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              name="confirmAdult"
              checked={formData.confirmAdult}
              onChange={handleChange}
              className="mt-1"
            />
            <span className="font-bold">
              I confirm that I am 18 years or older.
            </span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
              className="mt-1"
            />
            <span className="font-bold">
              I accept the Privacy Policy and Terms of Use.
            </span>
          </label>
        </div>
      );
    }

    // expert
    return (
      <div className="mt-4 space-y-2 text-sm">
        <label className="flex items-start gap-2">
          <input
            type="checkbox"
            name="acceptTerms"
            checked={formData.acceptTerms}
            onChange={handleChange}
            className="mt-1"
          />
          <span className="font-bold">
            I accept the Privacy Policy and Terms of Use, and understand that
            child data is visible only with parent approval.
          </span>
        </label>
      </div>
    );
  };

  return (
    <>
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="relative w-full max-w-[780px] aspect-[780/768]">
          {/* Arkaplan çerçeve */}
          <img
            src={registerBackground}
            alt="Create Account"
            className="absolute inset-0 w-full h-full object-contain"
          />

          {/* İçerik */}
          <div className="absolute inset-0 px-10 pt-32 pb-10 flex flex-col">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-3xl mx-auto text-left"
            >
              <h2
                className="text-3xl md:text-4xl font-black text-center mb-6"
                style={{ fontFamily: 'Arial Black, sans-serif' }}
              >
                {currentRole.title}
              </h2>

              {currentRole.description && (
                <p className="text-sm text-gray-800 text-center mb-4">
                  {currentRole.description}
                </p>
              )}

              {error && (
                <div className="bg-red-100 border-2 border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 font-semibold text-sm">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-100 border-2 border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4 font-semibold text-sm">
                  {success}
                </div>
              )}

              {renderFields()}
              {renderPasswordFields()}
              {renderCheckboxes()}

              <div className="mt-6 flex flex-col md:flex-row justify-center gap-6 items-center">
                <button
                  type="button"
                  onClick={handleCancel}
                  onMouseEnter={() => setCancelHover(true)}
                  onMouseLeave={() => setCancelHover(false)}
                >
                  <img
                    src={cancelHover ? cancelBtnHover : cancelBtn}
                    alt="Cancel"
                    className="h-12 w-auto"
                  />
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  onMouseEnter={() => setSignHover(true)}
                  onMouseLeave={() => setSignHover(false)}
                  className="disabled:opacity-60"
                >
                  <img
                    src={signHover ? signUpBtnHover : signUpBtn}
                    alt={currentRole.submitText}
                    className="h-12 w-auto"
                  />
                </button>
              </div>

              <p className="text-center text-[10px] text-gray-500 mt-6 leading-snug">
                LEGO® is a trademark of the LEGO Group of companies which does not
                sponsor, authorize or endorse this site.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* POPUP'LAR */}
      <CheckEmailPopup 
        show={showCheckEmailPopup}
        onClose={handlePopupClose}
        email={formData.email}
      />

      <ParentInvitationSentPopup
        show={showParentInvitationPopup}
        onClose={handlePopupClose}
        parentEmail={formData.parentEmail}
        childName={formData.fullName}
      />

      <ErrorPopup
        show={showErrorPopup}
        onClose={() => setShowErrorPopup(false)}
        message={errorMessage}
      />
    </>
  );
};

export default RegisterPage;