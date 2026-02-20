import React, { useState } from 'react';
import { CreditCard, IdCard, Upload, X } from "lucide-react";

export default function IdentityCheckStep({ register, setValue, watch, errors }) {
  const [selectedMethod, setSelectedMethod] = useState(watch("verificationMethod") || null);
  
  const idFile = watch("verificationFile");
  const consentFile = watch("consentFile");

  const handleMethodSelect = (methodId) => {
    setSelectedMethod(methodId);
    setValue("verificationMethod", methodId, { shouldValidate: true });

    // at a time one file upload
    if (methodId === "gov-id") {
      setValue("consentFile", null);
    } else if (methodId === "signed-consent") {
      setValue("verificationFile", null);
    } else {
      // If choosing micro-charge, clear both
      setValue("verificationFile", null);
      setValue("consentFile", null);
    }
  };

  const handleRemoveFile = (fieldName) => {
    setValue(fieldName, null, { shouldValidate: true });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#1e293b]">4. Identity Verification</h2>
        <p className="text-slate-500 text-sm">Additional verification steps based on your region and children's ages.</p>
      </div>

      <div className="bg-[#fff7ed] border border-[#ffedd5] p-4 rounded-lg flex gap-3">
        <div className="mt-1">
          <div className="w-5 h-5 rounded-full border-2 border-orange-400 flex items-center justify-center">
            <span className="text-orange-500 text-[10px] font-bold">✓</span>
          </div>
        </div>
        <div>
          <h4 className="text-orange-500 font-semibold ">COPPA Compliance Required:</h4>
          <p className="text-orange-500 text-xs mt-1">You have children under 13. Please choose a verification method to comply with COPPA regulations.</p>
        </div>
      </div>

      <input 
        type="hidden" 
        {...register("verificationMethod", { required: "Please select a verification method" })} 
      />

      <div className="space-y-4">
        {/* option 1: micro-charge */}
        <button
          type="button"
          onClick={() => handleMethodSelect("micro-charge")}
          className={`w-full text-left p-4 rounded-xl border transition-all ${
            selectedMethod === "micro-charge" ? "border-slate-400 ring-1 ring-slate-400" : "border-slate-200"
          }`}
        >
          <div className="flex gap-4 items-start">
            <CreditCard className="w-5 h-5 mt-1 text-slate-600" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Micro-charge verification</h4>
              <p className="text-xs text-slate-500">A small charge (under $1) will be made to your credit card and immediately refunded</p>
            </div>
          </div>
        </button>

        {/* pption 2: govt. ID */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => handleMethodSelect("gov-id")}
            className={`w-full text-left p-4 rounded-xl border transition-all ${
              selectedMethod === "gov-id" ? "border-slate-400 ring-1 ring-slate-400" : "border-slate-200"
            }`}
          >
            <div className="flex gap-4 items-start">
              <IdCard className="w-5 h-5 mt-1 text-slate-600" />
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Government ID Upload</h4>
                <p className="text-xs text-slate-500">Upload a photo of your driver’s license, passport, or state ID.</p>
              </div>
            </div>
          </button>
          
          {selectedMethod === "gov-id" && (
            <div className={`mx-2 p-8 border-2 border-dashed rounded-xl bg-slate-50 flex flex-col items-center space-y-3 ${errors?.verificationFile ? 'border-red-400' : 'border-slate-200'}`}>
              <Upload className="w-6 h-6 text-slate-400" />
              <p className="text-sm text-slate-600 font-medium text-center">Upload clear photo of your ID</p>
              
              {!idFile?.[0] ? (
                <>
                  <input 
                    type="file" id="id-upload" className="hidden" 
                    {...register("verificationFile", { required: selectedMethod === "gov-id" })} 
                  />
                  <label htmlFor="id-upload" className="px-6 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium cursor-pointer hover:bg-slate-50">
                    Choose Files
                  </label>
                </>
              ) : (
                <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  <p className="text-xs text-blue-600 font-medium truncate max-w-50">{idFile[0].name}</p>
                  <button type="button" onClick={() => handleRemoveFile("verificationFile")}>
                    <X className="w-4 h-4 text-blue-400 hover:text-red-500" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* option 3: signed consent */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => handleMethodSelect("signed-consent")}
            className={`w-full text-left p-4 rounded-xl border transition-all ${
              selectedMethod === "signed-consent" ? "border-slate-400 ring-1 ring-slate-400" : "border-slate-200"
            }`}
          >
            <div className="flex gap-4 items-start">
              <Upload className="w-5 h-5 mt-1 text-slate-600" />
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Signed Consent Upload</h4>
                <p className="text-xs text-slate-500">Print, sign, and upload our COPPA consent form.</p>
              </div>
            </div>
          </button>

          {selectedMethod === "signed-consent" && (
            <div className={`mx-2 p-8 border-2 border-dashed rounded-xl bg-slate-50 flex flex-col items-center space-y-3 ${errors?.consentFile ? 'border-red-400' : 'border-slate-200'}`}>
              <Upload className="w-6 h-6 text-slate-400" />
              <p className="text-sm text-slate-600 font-medium text-center">Upload your signed form</p>
              
              {!consentFile?.[0] ? (
                <>
                  <input 
                    type="file" id="consent-upload" className="hidden" 
                    {...register("consentFile", { required: selectedMethod === "signed-consent" })} 
                  />
                  <label htmlFor="consent-upload" className="px-6 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium cursor-pointer hover:bg-slate-50">
                    Choose Files
                  </label>
                </>
              ) : (
                <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  <p className="text-xs text-blue-600 font-medium truncate max-w-50">{consentFile[0].name}</p>
                  <button type="button" onClick={() => handleRemoveFile("consentFile")}>
                    <X className="w-4 h-4 text-blue-400 hover:text-red-500" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Global Error Message */}
      {(errors?.verificationMethod || errors?.verificationFile || errors?.consentFile) && (
        <p className="text-red-500 text-xs font-medium text-center">
          Please select a method and upload the required file.
        </p>
      )}
    </div>
  );
}