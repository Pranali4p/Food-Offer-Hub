import React from 'react';
import SignInForm from '../../components/SignInForm'; // Assuming the form component is here
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// This Server Component simply sets up the layout and loads the interactive Client Form.
const SignInPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <main className="flex-grow flex items-center justify-center p-4">
        {/* The SignInForm includes the "use client" directive and all form logic. */}
        <SignInForm />
      </main>
      <Footer />
    </div>
  );
};

export default SignInPage;