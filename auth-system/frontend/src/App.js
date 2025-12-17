import React, { useState } from 'react';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    email: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  const handleLogin = async () => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Login successful!');
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setUserData(data.user);
        setIsLoggedIn(true);
        setFormData({ name: '', dateOfBirth: '', email: '', password: '' });
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Unable to connect to server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Registration successful! You can now login.');
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setFormData({ name: '', dateOfBirth: '', email: '', password: '' });
        setTimeout(() => {
          setCurrentView('login');
          setSuccess('');
        }, 2000);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Unable to connect to server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUserData(null);
    setFormData({ name: '', dateOfBirth: '', email: '', password: '' });
    setSuccess('Logged out successfully');
  };

  const handleSubmit = (e) => {
    if (e.key === 'Enter') {
      if (currentView === 'login') {
        handleLogin();
      } else {
        handleRegister();
      }
    }
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)' }}>
        <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-800">Welcome!</h2>
          </div>
          
          {userData && (
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-6 mb-6">
              <p className="text-gray-700 mb-2">
                <span className="font-semibold">Name:</span> {userData.name}
              </p>
              <p className="text-gray-700 mb-2">
                <span className="font-semibold">Email:</span> {userData.email}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Date of Birth:</span> {new Date(userData.dateOfBirth).toLocaleDateString()}
              </p>
            </div>
          )}

          <button
            onClick={handleLogout}
            className="w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' }}
          >
            LOGOUT
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)' }}>
      <div className="w-full max-w-md">
        {/* Tab Navigation */}
        <div className="flex mb-6 rounded-lg overflow-hidden shadow-lg">
          <button
            onClick={() => {
              setCurrentView('login');
              setError('');
              setSuccess('');
            }}
            className="flex-1 py-4 font-bold text-lg transition-all duration-300"
            style={{
              background: currentView === 'login' ? '#06b6d4' : '#1e3a5f',
              color: 'white'
            }}
          >
            SIGN IN
          </button>
          <button
            onClick={() => {
              setCurrentView('register');
              setError('');
              setSuccess('');
            }}
            className="flex-1 py-4 font-bold text-lg transition-all duration-300"
            style={{
              background: currentView === 'register' ? '#06b6d4' : '#1e3a5f',
              color: 'white'
            }}
          >
            SIGN UP
          </button>
        </div>

        {/* Auth Form */}
        <div className="rounded-lg shadow-2xl p-8" style={{ background: '#1e3a5f' }}>
          {/* User Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gray-600 border-4 border-gray-500 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
          </div>

          {/* Error/Success Messages */}
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500 bg-opacity-20 border border-red-400 text-red-200 text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-3 rounded-lg bg-green-500 bg-opacity-20 border border-green-400 text-green-200 text-sm">
              {success}
            </div>
          )}

          {/* Login Form */}
          {currentView === 'login' && (
            <div>
              <div className="mb-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onKeyPress={handleSubmit}
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-700 bg-opacity-50 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div className="mb-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                    </svg>
                  </div>
                  <input
                    type="password"
                    name="password"
                    placeholder="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    onKeyPress={handleSubmit}
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-700 bg-opacity-50 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mb-6 text-sm">
                <label className="flex items-center text-cyan-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="mr-2 w-4 h-4"
                  />
                  Remember me
                </label>
                <a href="#" className="text-cyan-400 hover:text-cyan-300">Forgot your password?</a>
              </div>

              <button
                onClick={handleLogin}
                disabled={isLoading}
                className="w-full py-3 rounded-lg font-bold text-lg text-white transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' }}
              >
                {isLoading ? 'LOADING...' : 'LOGIN'}
              </button>
            </div>
          )}

          {/* Registration Form */}
          {currentView === 'register' && (
            <div>
              <div className="mb-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onKeyPress={handleSubmit}
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-700 bg-opacity-50 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div className="mb-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                    </svg>
                  </div>
                  <input
                    type="date"
                    name="dateOfBirth"
                    placeholder="date of birth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    onKeyPress={handleSubmit}
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-700 bg-opacity-50 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>

              <div className="mb-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onKeyPress={handleSubmit}
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-700 bg-opacity-50 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div className="mb-6">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                    </svg>
                  </div>
                  <input
                    type="password"
                    name="password"
                    placeholder="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    onKeyPress={handleSubmit}
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-700 bg-opacity-50 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <button
                onClick={handleRegister}
                disabled={isLoading}
                className="w-full py-3 rounded-lg font-bold text-lg text-white transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' }}
              >
                {isLoading ? 'CREATING ACCOUNT...' : 'REGISTER'}
              </button>
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-6 text-white text-sm">
          {currentView === 'login' ? (
            <p>Don't have an account? Click SIGN UP above</p>
          ) : (
            <p>Already have an account? Click SIGN IN above</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
