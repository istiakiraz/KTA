import { Info } from "lucide-react";
import React from "react";

export default function SafetyStep({ errors, register, country }) {
  return (
    <>
      {country === "AUS" && 
      (
        <div className="space-y-8">
          {/* Step Header */}
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-[#1e293b]">
              5. Child Safety Notices
            </h2>
          </div>

          {/* Info Box */}
          <div className="bg-gray-50 border border-gray-300 p-4 rounded-lg flex gap-3 items-start">
            <Info className="w-10 h-10 text-primary mt-0.5" />
            <p className="text-primary text-sm leading-relaxed">
             KTA+ is committed to the National Principles for Child Safe Organizations in Australia. All online spaces are moderated, and parents have dashboard oversight.
            </p>
          </div>

          {/* Checkbox Section */}
          <div className="flex items-start gap-3 px-1">
            <div className="flex items-center h-6">
              <input
                id="digital-consent"
                type="checkbox"
                className={`w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer ${
                  errors?.digitalConsent
                    ? "border-red-500 ring-1 ring-red-500"
                    : ""
                }`}
                {...register("childSafetyConsent", {
                  required: "You must provide consent to continue",
                })}
              />
            </div>
            <label
              htmlFor="digital-consent"
              className="text-[#334155] text-[15px] leading-snug cursor-pointer select-none"
            >
              I have read and understood the Child Safety Notice.
            </label>
          </div>

          {errors?.digitalConsent && (
            <p className="text-red-500 text-xs font-medium pl-8">
              - {errors.digitalConsent.message}
            </p>
          )}
        </div>
      )}
      {country === "US" && 
      (
        <div className="space-y-8">
          {/* Step Header */}
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-[#1e293b]">
              6. Child Safety Notices
            </h2>
          </div>

          {/* Info Box */}
          <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex gap-3 items-start">
            <Info className="w-8 h-8 text-primary mt-0.5" />
            <p className="text-primary text-sm leading-relaxed">
              By law in the United States, concerns may be reported to law enforcement or CPS if child safety issues arise.
            </p>
          </div>

          {/* Checkbox Section */}
          <div className="flex items-start gap-3 px-1">
            <div className="flex items-center h-6">
              <input
                id="digital-consent"
                type="checkbox"
                className={`w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer ${
                  errors?.digitalConsent
                    ? "border-red-500 ring-1 ring-red-500"
                    : ""
                }`}
                {...register("childSafetyConsent", {
                  required: "You must provide consent to continue",
                })}
              />
            </div>
            <label
              htmlFor="digital-consent"
              className="text-[#334155] text-[15px] leading-snug cursor-pointer select-none"
            >
              I have read and understood the Child Safety Notice.
            </label>
          </div>

          {errors?.digitalConsent && (
            <p className="text-red-500 text-xs font-medium pl-8">
              - {errors.digitalConsent.message}
            </p>
          )}
        </div>
      )}
    </>
  );
}
