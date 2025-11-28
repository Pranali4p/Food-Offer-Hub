"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SignInForm: React.FC = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setError("No user found. Please sign up first.");
      setIsLoading(false);
      return;
    }

    const { email: storedEmail, password: storedPassword } = JSON.parse(storedUser);

    setTimeout(() => {
      setIsLoading(false);
      if (email === storedEmail && password === storedPassword) {
        // Successful login → redirect to Home page
        router.push("/");
      } else {
        setError("Invalid email or password");
      }
    }, 1500);
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4 text-center">
        Welcome Back!
      </h1>
      <form onSubmit={handleSignIn} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-1 block w-full px-4 py-3 border rounded-lg focus:ring-red-500 focus:border-red-500 transition"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="mt-1 block w-full px-4 py-3 border rounded-lg focus:ring-red-500 focus:border-red-500 transition"
            disabled={isLoading}
          />
        </div>

        {error && <div className="text-sm text-red-600 text-center p-2 bg-red-50 rounded">{error}</div>}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 rounded-lg text-white font-bold transition duration-200 ${
            isLoading ? "bg-red-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"
          }`}
        >
          {isLoading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="mt-6 text-center text-sm">
        <p className="text-gray-600">
          Do not have an account?{" "}
          <Link href="/signup" className="text-red-600 font-medium hover:text-red-500">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignInForm;
