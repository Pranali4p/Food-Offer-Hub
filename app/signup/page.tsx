import React from 'react';
import SignUpForm from '../../components/SignUpForm'; // Import the new form component
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// This Server Component sets up the layout and loads the interactive Client Form.
const SignUpPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <main className="flex-grow flex items-center justify-center p-4">
        {/* Added a container for the form and header to control layout on wider screens */}
        <div className="w-full max-w-lg lg:max-w-xl">
          <div className="text-center mb-8 hidden sm:block">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-2">
              Join Our Community
            </h1>
            <p className="text-xl text-red-600 font-medium">
              Find the best food deals, registered just for you.
            </p>
          </div>
          {/* The SignUpForm includes the "use client" directive and all form logic. */}
          <SignUpForm />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SignUpPage;