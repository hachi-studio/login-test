import React, { useState, useEffect } from 'react';
import { Button, Input, IconButton } from '@tablecheck/tablekit-react-css';
import './App.css';

// Sample cities list for location autocomplete
const cities = [
  'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego',
  'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco',
  'Indianapolis', 'Seattle', 'Denver', 'Washington', 'Boston', 'El Paso', 'Nashville', 'Detroit',
  'Oklahoma City', 'Portland', 'Las Vegas', 'Memphis', 'Louisville', 'Baltimore', 'Milwaukee', 'Albuquerque',
  'Tucson', 'Fresno', 'Sacramento', 'Kansas City', 'Mesa', 'Atlanta', 'Omaha', 'Colorado Springs',
  'Raleigh', 'Virginia Beach', 'Miami', 'Oakland', 'Minneapolis', 'Tulsa', 'Cleveland', 'Wichita',
  'Arlington', 'New Orleans', 'Honolulu', 'London', 'Paris', 'Tokyo', 'Sydney', 'Toronto', 'Vancouver',
  'Berlin', 'Madrid', 'Rome', 'Amsterdam', 'Barcelona', 'Dubai', 'Singapore', 'Hong Kong'
];

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState('email'); // 'email', 'password', 'verify-email', 'reset-password', 'enter-name', 'diner-profile'
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '']);
  const [verificationError, setVerificationError] = useState('');
  const [resendCountdown, setResendCountdown] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [location, setLocation] = useState('');
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [dinerType, setDinerType] = useState('');
  const [selectedAllergies, setSelectedAllergies] = useState([]);
  const [showAllergiesDropdown, setShowAllergiesDropdown] = useState(false);
  const [birthday, setBirthday] = useState('');

  const openModal = () => {
    setIsModalOpen(true);
    setStep('email');
    setEmail('');
    setEmailError('');
    setPassword('');
    setVerificationCode(['', '', '', '', '']);
    setVerificationError('');
    setShowToast(false);
    setFirstName('');
    setLastName('');
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
    setStep('email');
    setEmail('');
    setEmailError('');
    setPassword('');
    setVerificationCode(['', '', '', '', '']);
    setVerificationError('');
    setResendCountdown(0);
    setShowToast(false);
    setFirstName('');
    setLastName('');
    setPhoneNumber('');
    setLocation('');
    setLocationSuggestions([]);
    setShowLocationDropdown(false);
    setDinerType('');
    setSelectedAllergies([]);
    setShowAllergiesDropdown(false);
    setBirthday('');
  };

  const validateEmail = (emailValue) => {
    if (!emailValue.trim()) {
      return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue.trim())) {
      return 'Please enter a valid email address';
    }
    return '';
  };

  const handleForgotPassword = () => {
    setStep('reset-password');
  };


  // Handle Escape key to close modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isModalOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  const handleContinue = () => {
    if (step === 'email') {
      const error = validateEmail(email);
      if (error) {
        setEmailError(error);
        return;
      }
      setEmailError('');
      if (email.toLowerCase() === 'hello@gmail.com') {
        setStep('password');
      } else {
        setStep('verify-email');
        setResendCountdown(60);
        setVerificationError('');
        setToastMessage('Verification code 1 1 1 1 1');
        setShowToast(true);
        // Auto-hide toast after 4 seconds
        setTimeout(() => {
          setShowToast(false);
        }, 4000);
      }
    } else if (step === 'password') {
      // Handle password login - accept any password for hello@gmail.com
      if (email.toLowerCase() === 'hello@gmail.com' && password.trim()) {
        handleLoginSuccess();
      }
    } else if (step === 'enter-name') {
      // Navigate to diner profile
      setStep('diner-profile');
    } else if (step === 'diner-profile') {
      // Handle diner profile submission and log in
      handleLoginSuccess();
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    closeModal();
    setToastMessage('Logged in');
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');
    setPhoneNumber('');
    setLocation('');
    setDinerType('');
    setSelectedAllergies([]);
    setBirthday('');
  };

  const handleSkip = () => {
    // Skip diner profile and close modal or proceed
    console.log('Skipped diner profile');
    closeModal();
  };

  const handleAllergyToggle = (allergy) => {
    setSelectedAllergies(prev => {
      if (prev.includes(allergy)) {
        return prev.filter(a => a !== allergy);
      } else {
        return [...prev, allergy];
      }
    });
  };

  const handleBack = () => {
    if (step === 'password') {
      setStep('email');
      setPassword('');
    }
  };


  const handleSocialLogin = (provider) => {
    if (provider === 'facebook') {
      // Facebook login - direct login
      handleLoginSuccess();
    } else if (provider === 'google' || provider === 'yahoo') {
      // Google/Yahoo - account creation, skip email verification, go to details
      // Prefill name with John Doe
      setFirstName('John');
      setLastName('Doe');
      setStep('enter-name');
      setShowToast(false);
    }
  };

  const handleVerificationCodeChange = (index, value) => {
    if (value.length > 1) return; // Only allow single digit
    
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
    setVerificationError(''); // Clear error when user types

    // Auto-focus next input
    if (value && index < 4) {
      const nextInput = document.getElementById(`verification-${index + 1}`);
      if (nextInput) nextInput.focus();
    }

    // Validate when all fields are filled
    if (value && index === 4) {
      setTimeout(() => {
        const fullCode = [...newCode];
        fullCode[index] = value;
        const code = fullCode.join('');
        if (code.length === 5) {
          if (code === '11111') {
            setVerificationError('');
            // Success - navigate to name entry screen
            setTimeout(() => {
              setStep('enter-name');
            }, 500);
          } else {
            setVerificationError('Invalid verification code');
          }
        }
      }, 0);
    }
  };

  const handleVerificationKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
      const prevInput = document.getElementById(`verification-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
    if (e.key === 'Backspace' && verificationCode[index]) {
      const newCode = [...verificationCode];
      newCode[index] = '';
      setVerificationCode(newCode);
      setVerificationError('');
    }
  };

  // Resend countdown timer
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => {
        setResendCountdown(resendCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  return (
    <div className="app-container">
      {isLoggedIn ? (
        <Button 
          onClick={handleLogout}
          data-variant="primary"
          className="login-button"
        >
          Logout
        </Button>
      ) : (
        <Button 
          onClick={openModal}
          data-variant="primary"
          className="login-button"
        >
          Log in
        </Button>
      )}

      {isModalOpen && (
        <div 
          className="modal-overlay" 
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 id="modal-title" className="modal-title">
                {step === 'email' && 'Log in or sign up'}
                {step === 'password' && 'Welcome back'}
                {step === 'verify-email' && 'Verify email'}
                {step === 'reset-password' && 'Reset password'}
                {step === 'enter-name' && 'Details'}
                {step === 'diner-profile' && 'Diner Profile'}
              </h2>
              <IconButton
                onClick={closeModal}
                className="close-button"
                aria-label="Close modal"
                data-variant="ghost"
              >
                <span className="close-icon">×</span>
              </IconButton>
            </div>

            <div className="modal-body">
              {step === 'email' && (
                <>
                  <p className="modal-description">
                    Enter the email associated with your TableCheck account, or new email to sign up.
                  </p>

                  <div className="input-container">
                    <Input
                      data-stretch
                      data-size="medium"
                      type="email"
                      aria-label="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) {
                          setEmailError('');
                        }
                      }}
                      className={`email-input ${emailError ? 'error' : ''}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleContinue();
                        }
                      }}
                    />
                    {emailError && (
                      <div className="email-error-message">
                        {emailError}
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={handleContinue}
                    data-variant="primary"
                    className="continue-button"
                  >
                    Continue
                  </Button>

                  <div className="social-separator">
                    <span className="separator-text">Or continue with</span>
                  </div>

                  <div className="social-buttons">
                    <Button
                      onClick={() => handleSocialLogin('facebook')}
                      aria-label="Continue with Facebook"
                      data-variant="ghost"
                      className="social-button"
                    >
                      <span className="social-icon facebook-icon">f</span>
                    </Button>
                    <Button
                      onClick={() => handleSocialLogin('google')}
                      aria-label="Continue with Google"
                      data-variant="ghost"
                      className="social-button"
                    >
                      <span className="social-icon google-icon">G</span>
                    </Button>
                    <Button
                      onClick={() => handleSocialLogin('yahoo')}
                      aria-label="Continue with Yahoo"
                      data-variant="ghost"
                      className="social-button"
                    >
                      <span className="social-icon yahoo-icon">Y!</span>
                    </Button>
                  </div>

                  <p className="terms-text">
                    By continuing and creating an account, you agree to the{' '}
                    <a href="/terms" className="terms-link">relevant terms and policies</a>.
                  </p>
                </>
              )}

              {step === 'password' && (
                <>
                  <div className="input-container">
                    <Input
                      data-stretch
                      data-size="medium"
                      type="password"
                      aria-label="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="email-input"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && password.trim()) {
                          handleContinue();
                        }
                      }}
                    />
                  </div>

                  <div className="forgot-password-container">
                    <a href="#" className="forgot-password-link" onClick={(e) => { e.preventDefault(); handleForgotPassword(); }}>
                      Forgot password?
                    </a>
                  </div>

                  <div className="button-group">
                    <Button
                      onClick={handleBack}
                      data-variant="ghost"
                      className="back-button"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handleContinue}
                      data-variant="primary"
                      className="login-button-action"
                      disabled={!password.trim()}
                    >
                      Login
                    </Button>
                  </div>
                </>
              )}

              {step === 'verify-email' && (
                <>
                  <p className="modal-description">
                    We have sent an email to <strong>{email}</strong> enter the verification code or click the link
                  </p>

                  <div className="verification-code-container">
                    {verificationCode.map((digit, index) => (
                      <input
                        key={index}
                        id={`verification-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => {
                          const value = e.target.value.replace(/[^0-9]/g, '');
                          handleVerificationCodeChange(index, value);
                        }}
                        onKeyDown={(e) => handleVerificationKeyDown(index, e)}
                        className={`verification-input ${verificationError ? 'error' : ''}`}
                      />
                    ))}
                  </div>

                  {verificationError && (
                    <div className="verification-error">
                      <span className="error-icon">⚠</span>
                      {verificationError}
                    </div>
                  )}

                  <p className="tip-text">
                    Tip: Be sure to check your inbox and spam folders
                  </p>

                  <div className="resend-container">
                    <Button
                      onClick={() => {
                        setResendCountdown(60);
                        setVerificationCode(['', '', '', '', '']);
                        setVerificationError('');
                        // Handle resend
                      }}
                      data-variant="ghost"
                      className="resend-button"
                      disabled={resendCountdown > 0}
                    >
                      {resendCountdown > 0 ? `Resend in ${resendCountdown}` : 'Resend email'}
                    </Button>
                  </div>
                </>
              )}

              {step === 'reset-password' && (
                <>
                  <p className="modal-description">
                    If an account exists for <strong>{email}</strong>, you'll receive an email with instructions to reset your password within a few minutes.
                  </p>
                </>
              )}

              {step === 'enter-name' && (
                <>
                  <div className="name-inputs-row">
                    <div className="input-container name-input">
                      <Input
                        data-stretch
                        data-size="medium"
                        type="text"
                        aria-label="First name"
                        placeholder="First name *"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="email-input"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && firstName.trim() && lastName.trim()) {
                            handleContinue();
                          }
                        }}
                      />
                    </div>

                    <div className="input-container name-input">
                      <Input
                        data-stretch
                        data-size="medium"
                        type="text"
                        aria-label="Last name"
                        placeholder="Last name *"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="email-input"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && firstName.trim() && lastName.trim()) {
                            handleContinue();
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className="input-container">
                    <Input
                      data-stretch
                      data-size="medium"
                      type="tel"
                      aria-label="Phone number"
                      placeholder="Phone number (optional)"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="email-input"
                    />
                  </div>

                  <div className="input-container location-container">
                    <Input
                      data-stretch
                      data-size="medium"
                      type="text"
                      aria-label="Location"
                      placeholder="Location (optional)"
                      value={location}
                      onChange={(e) => {
                        const value = e.target.value;
                        setLocation(value);
                        if (value.trim()) {
                          const filtered = cities.filter(city => 
                            city.toLowerCase().includes(value.toLowerCase())
                          );
                          setLocationSuggestions(filtered);
                          setShowLocationDropdown(filtered.length > 0);
                        } else {
                          setLocationSuggestions([]);
                          setShowLocationDropdown(false);
                        }
                      }}
                      onFocus={() => {
                        if (locationSuggestions.length > 0) {
                          setShowLocationDropdown(true);
                        }
                      }}
                      onBlur={() => {
                        // Delay to allow click on suggestion
                        setTimeout(() => {
                          setShowLocationDropdown(false);
                        }, 200);
                      }}
                      className="email-input"
                    />
                    {showLocationDropdown && locationSuggestions.length > 0 && (
                      <div className="location-dropdown">
                        {locationSuggestions.map((city, index) => (
                          <div
                            key={index}
                            className="location-suggestion"
                            onClick={() => {
                              setLocation(city);
                              setLocationSuggestions([]);
                              setShowLocationDropdown(false);
                            }}
                          >
                            {city}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={handleContinue}
                    data-variant="primary"
                    className="continue-button"
                  >
                    Continue
                  </Button>
                </>
              )}

              {step === 'diner-profile' && (
                <>
                  <div className="diner-profile-section">
                    <label className="diner-profile-label">What kind of diner are you?</label>
                    <div className="diner-type-buttons">
                      <Button
                        onClick={() => setDinerType('fine-diner')}
                        data-variant={dinerType === 'fine-diner' ? 'primary' : 'ghost'}
                        className="diner-type-button"
                      >
                        Fine diner
                      </Button>
                      <Button
                        onClick={() => setDinerType('value-seeker')}
                        data-variant={dinerType === 'value-seeker' ? 'primary' : 'ghost'}
                        className="diner-type-button"
                      >
                        Value seeker
                      </Button>
                      <Button
                        onClick={() => setDinerType('explorer')}
                        data-variant={dinerType === 'explorer' ? 'primary' : 'ghost'}
                        className="diner-type-button"
                      >
                        Explorer
                      </Button>
                    </div>
                  </div>

                  <div className="diner-profile-section">
                    <label className="diner-profile-label">Allergies & restrictions</label>
                    <div className="input-container location-container">
                      <Input
                        data-stretch
                        data-size="medium"
                        type="text"
                        aria-label="Allergies and restrictions"
                        placeholder="Select allergies & restrictions"
                        value={selectedAllergies.join(', ')}
                        readOnly
                        onClick={() => setShowAllergiesDropdown(!showAllergiesDropdown)}
                        className="email-input"
                      />
                      {showAllergiesDropdown && (
                        <div className="location-dropdown allergies-dropdown">
                          {['Vegan', 'Halal', 'Kosher', 'No dairy', 'No gluten', 'No nuts', 'No shellfish', 'Vegetarian', 'Pescatarian'].map((allergy) => (
                            <div
                              key={allergy}
                              className={`location-suggestion ${selectedAllergies.includes(allergy) ? 'selected' : ''}`}
                              onClick={() => handleAllergyToggle(allergy)}
                            >
                              <span>{allergy}</span>
                              {selectedAllergies.includes(allergy) && <span className="checkmark">✓</span>}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {selectedAllergies.length > 0 && (
                      <div className="selected-allergies">
                        {selectedAllergies.map((allergy) => (
                          <span key={allergy} className="allergy-tag">
                            {allergy}
                            <button
                              type="button"
                              className="remove-allergy"
                              onClick={() => handleAllergyToggle(allergy)}
                              aria-label={`Remove ${allergy}`}
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="diner-profile-section">
                    <label className="diner-profile-label">Birthday</label>
                    <div className="input-container">
                      <Input
                        data-stretch
                        data-size="medium"
                        type="date"
                        aria-label="Birthday"
                        value={birthday}
                        onChange={(e) => setBirthday(e.target.value)}
                        className="email-input"
                      />
                    </div>
                  </div>

                  <div className="diner-profile-buttons">
                    <Button
                      onClick={handleSkip}
                      data-variant="ghost"
                      className="skip-button"
                    >
                      Skip
                    </Button>
                    <Button
                      onClick={handleContinue}
                      data-variant="primary"
                      className="done-button"
                    >
                      Done
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="toast-container">
          <div className="toast">
            {toastMessage || 'Verification code 1 1 1 1 1'}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
