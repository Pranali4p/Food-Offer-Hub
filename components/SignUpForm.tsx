"use client";

import React, { useState } from 'react';
import { UserPlus, LogIn, ArrowLeft } from 'lucide-react';

// Define Props interface for the SignInMock component
interface SignInMockProps {
  onBackToSignup: () => void;
}

// --- Mock Sign In Component ---
// This component simulates the sign-in page the user would be taken to.
const SignInMock: React.FC<SignInMockProps> = ({ onBackToSignup }) => {
  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl transition duration-300 hover:shadow-red-300/50">
      <div className="text-center mb-8">
        <LogIn size={48} className="text-gray-900 mx-auto mb-4" />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Welcome Back!</h1>
        <p className="text-gray-500">This is the mock sign-in page.</p>
      </div>
      <div className="space-y-4">
        <p className="text-center text-gray-700">
          You have successfully signed up and would now typically log in here.
        </p>
        <button
          onClick={onBackToSignup}
          className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white bg-red-600 hover:bg-red-700 transition duration-200"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Go Back to Sign Up
        </button>
      </div>
    </div>
  );
};


// --- Main Application Component (Handles Sign Up, Success, and Mock Sign In Views) ---
const App: React.FC = () => {
  // State to control which view is currently displayed: 'signup', 'success', or 'signin'
  const [view, setView] = useState<'signup' | 'success' | 'signin'>('signup');
  const [name, setName] = useState('');
  
  // State for form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Function to handle the form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Basic client-side validation
    if (!name || !email || !password || !confirmPassword) {
      setError('All fields are required.');
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
        setError('Password must be at least 6 characters long.');
        setIsLoading(false);
        return;
    }

    // Since we are not using next/router, we simulate success state transition here
    // And store user data in localStorage (if necessary for persistence across refreshes, though not ideal)
    localStorage.setItem('user', JSON.stringify({ name, email, password }));

    // 🚀 Simulate an API call for registration
    setTimeout(() => {
      setIsLoading(false);
      // Simulate successful registration
      console.log('Registration Successful:', { name, email });
      // Transition to success view
      setView('success');
    }, 1500);
  };
  
  // Renders the Success Screen
  if (view === 'success') {
    return (
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl text-center">
        <UserPlus size={48} className="text-green-500 mx-auto mb-4" />
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Registration Complete!</h2>
        <p className="text-gray-600 mb-6">
          Welcome to Food Offer Hub, {name}! You can now sign in to access your deals.
        </p>
        <button 
          onClick={() => setView('signin')}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white bg-green-600 hover:bg-green-700 transition duration-200"
        >
          Go to Sign In
        </button>
      </div>
    );
  }

  // Renders the Mock Sign In Screen
  if (view === 'signin') {
    return <SignInMock onBackToSignup={() => setView('signup')} />;
  }

  // Renders the Sign Up Form (Default View)
  return (
    // 📝 Sign Up Card Container
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl transition duration-300 hover:shadow-red-300/50">
      
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-red-700 mb-1 tracking-wider uppercase">Join Our Community</h2>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Create Your Account</h1>
        <p className="text-gray-500">Find the best food deals, registered just for you.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Full Name Input */}
        <div>
          <label 
            htmlFor="name" 
            className="block text-sm font-medium text-gray-700"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            // Enhanced styling
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 transition duration-150"
            disabled={isLoading}
          />
        </div>

        {/* Email Input */}
        <div>
          <label 
            htmlFor="email" 
            className="block text-sm font-medium text-gray-700"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            // Enhanced styling
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 transition duration-150"
            disabled={isLoading}
          />
        </div>

        {/* Password Input */}
        <div>
          <label 
            htmlFor="password" 
            className="block text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            // Enhanced styling
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 transition duration-150"
            disabled={isLoading}
          />
        </div>

        {/* Confirm Password Input */}
        <div>
          <label 
            htmlFor="confirm-password" 
            className="block text-sm font-medium text-gray-700"
          >
            Confirm Password
          </label>
          <input
            id="confirm-password"
            name="confirm-password"
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            // Enhanced styling
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 transition duration-150"
            disabled={isLoading}
          />
        </div>

        {/* Error Message Display */}
        {error && (
          <div className="text-sm text-red-600 font-medium text-center p-2 bg-red-50 rounded-lg border border-red-200">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white transition duration-200 ${
              isLoading 
                ? 'bg-red-400 cursor-not-allowed' 
                : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'
            }`}
          >
            {isLoading ? (
                // Simple loading spinner
                <svg className="animate-spin h-5 w-5 text-white mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : (
                <>
                    <UserPlus className="h-5 w-5 mr-2" />
                    Sign Up
                </>
            )}
          </button>
        </div>
      </form>

      {/* Footer Links (Sign In) */}
      <div className="mt-6 text-center text-sm">
        <p className="mt-3 text-gray-600">
          Already have an account?{' '}
          <button 
            onClick={() => setView('signin')}
            className="font-medium text-red-600 hover:text-red-500 focus:outline-none"
          >
            Sign In
          </button>
        </p>
      </div>

    </div>
  );
};

// Wrapper to center the App content
const Wrapper: React.FC = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 font-sans antialiased">
            <App />
        </div>
    )
}

export default Wrapper;