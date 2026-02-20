

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function CreateAccountStep({ register }) {
  // show pass
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-3">1. Create Parent Account</h2>
      <p className="text-gray-600 mb-8">Set up your secure account to manage your family's learning journey.</p>

      {/* full Name Field */}
      <div className="space-y-2">
        <label htmlFor="fullName" className="block font-medium text-gray-700">
          Full Name
        </label>
        <input
          type="text"
          id="fullName"
          {...register("fullName", { required: true })}
          placeholder="Enter your full name"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition"
        />
      </div>

      {/* email Address Field */}
      <div className="space-y-2">
        <label htmlFor="email" className="block font-medium text-gray-700">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          {...register("email", { required: true })}
          placeholder="Enter your email address"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition"
        />
      </div>

      {/* phone Number Field */}
      <div className="space-y-2">
        <label htmlFor="phoneNumber" className="block font-medium text-gray-700">
          Phone Number
        </label>
        <div className="flex gap-2">
          <div className="relative shrink-0">
            <select
              id="countryCode"
              {...register("countryCode")}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none appearance-none pr-8 bg-white"
              defaultValue="+1"
            >
              <option value="+1">+1 (US)</option>
              <option value="+44">+44 (UK)</option>
              <option value="+91">+91 (IN)</option>
              <option value="+61">+61 (AU)</option>
              <option value="+81">+81 (JP)</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
          <input
            type="number"
            id="phoneNumber"
            {...register("phoneNumber", { required: true })}
            placeholder="Phone number"
            className="grow px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition"
          />
        </div>
      </div>

      {/* password Field with Show/Hide toggle */}
      <div className="space-y-2">
        <label htmlFor="password" className="block font-medium text-gray-700">
          Password
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"} 
            id="password"
            {...register("password", { required: true })}
            placeholder="Create a strong password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition pr-12"
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-y-0 right-0 cursor-pointer flex items-center px-3 text-gray-500 hover:text-gray-700 focus:outline-none"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={20} strokeWidth={2} />
            ) : (
              <Eye size={20} strokeWidth={2} />
            )}
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Use at least 8 characters with a mix of letters, numbers, and symbols.
        </p>
      </div>
    </div>
  );
}