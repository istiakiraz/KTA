import React, { useState } from "react";
import EmailSvg from "../../Svg/EmailSvg";
import PhoneSvg from "../../Svg/PhoneSvg";
import { Button } from "../../ui/button";

export default function VerifyStep({formData}) {
  const [emailVerified, setEmailVerified] = useState(false);
  const [smsVerified, setSmsVerified] = useState(false);
  const [showEmailCodeInput, setShowEmailCodeInput] = useState(false);
  const [showSMSCodeInput, setShowSMSCodeInput] = useState(false);
  const [emailCode, setEmailCode] = useState("");
  const [smsCode, setSmsCode] = useState("");
  const [emailTimer, setEmailTimer] = useState(45);
  const [smsTimer, setSmsTimer] = useState(45);

  // email and phone 
  const maskedEmail = formData.email;
  const maskedPhone = formData.countryCode + formData.phoneNumber;

  const handleSendEmailCode = () => {
    setShowEmailCodeInput(true);
    // start timer
    const interval = setInterval(() => {
      setEmailTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleVerifyEmail = () => {
    if (emailCode.length === 6) {
      setEmailVerified(true);
      setShowEmailCodeInput(false);
    }
  };

  const handleResendEmailCode = () => {
    setEmailTimer(45);
    setEmailCode("");
    // Reset timer logic here
  };

  const handleSendSMSCode = () => {
    setShowSMSCodeInput(true);
    //start timer
    const interval = setInterval(() => {
      setSmsTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleVerifySMS = () => {
    if (smsCode.length === 6) {
      setSmsVerified(true);
      setShowSMSCodeInput(false);
    }
  };

  const handleResendSMSCode = () => {
    setSmsTimer(45);
    setSmsCode("");
    // Reset timer logic here
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          2. Verify Your Account
        </h2>
        <p className="text-gray-600">
          We need to verify your email and phone number for security.
        </p>
      </div>

      {/* Email Verification Section */}
      <div className="bg-white  rounded-xl w-full ">
        <div className="">
          <div className="flex flex-col items-start space-x-4">
            <div className="p-4 bg-blue-50 flex gap-4 w-full rounded-sm">
              <EmailSvg />

              <div>
                <h3 className="font-medium text-lg text-gray-800">
                  Email Verification
                </h3>
                <p className="text-blue-500 text-sm mt-1">{maskedEmail}</p>
              </div>
            </div>

            <div className="w-full">
              {!showEmailCodeInput && !emailVerified && (
                <Button
                  variant="outline"
                  onClick={handleSendEmailCode}
                  className="mt-4 min-w-full px-5 py-6 cursor-pointer "
                >
                  Send Email Code
                </Button>
              )}

              {showEmailCodeInput && !emailVerified && (
                <div className="mt-4 space-y-4">
                  <p className="">Enter 6-digit Email code</p>
                  <div className="flex space-x-3">
                    <input
                      type="text"
                      value={emailCode}
                      onChange={(e) =>
                        setEmailCode(
                          e.target.value.replace(/\D/g, "").slice(0, 6)
                        )
                      }
                      placeholder="Enter email code"
                      className="grow px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none"
                      maxLength={6}
                    />
                    <button
                      onClick={handleVerifyEmail}
                      className="px-6 py-3 bg-green-600 text-white font-medium cursor-pointer rounded-lg hover:bg-green-700 transition"
                      disabled={emailCode.length !== 6}
                    >
                      Verify
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">
                    {emailTimer > 0 ? (
                      <span>
                        You can resend the code in{" "}
                        <span className="font-medium">{emailTimer}</span>{" "}
                        seconds.{" "}
                      </span>
                    ) : (
                      <button
                        onClick={handleResendEmailCode}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Resend Code
                      </button>
                    )}
                  </div>
                </div>
              )}

              {emailVerified && (
                <div className="mt-4 inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Email Verified
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SMS Verification Section */}
      <div className=" rounded-xl ">
        <div className="">
          <div className="flex flex-col w-full items-start space-x-4">
            <div className="p-4 flex gap-4 w-full bg-[#FAF5FF] rounded-sm">
              <PhoneSvg className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="font-medium text-gray-800">SMS Verification</h3>
                <p className="text-purple-600 text-sm mt-1">{maskedPhone}</p>
              </div>
            </div>

            <div className="w-full">
              {!showSMSCodeInput && !smsVerified && (
                <Button
                  variant="outline"
                  onClick={handleSendSMSCode}
                  className="mt-4 cursor-pointer w-full px-5 py-6  "
                >
                  Send SMS Code
                </Button>
              )}

              {showSMSCodeInput && !smsVerified && (
                <div className="mt-4 space-y-4">
                  <p className="text-sm text-gray-700">
                    Enter 6-digit SMS code
                  </p>
                  <div className="flex space-x-3">
                    <input
                      type="text"
                      value={smsCode}
                      onChange={(e) =>
                        setSmsCode(
                          e.target.value.replace(/\D/g, "").slice(0, 6)
                        )
                      }
                      placeholder="Enter SMS code"
                      className="grow px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none"
                      maxLength={6}
                    />
                    <button
                      onClick={handleVerifySMS}
                      className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 cursor-pointer transition"
                      disabled={smsCode.length !== 6}
                    >
                      Verify
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">
                    {smsTimer > 0 ? (
                      <span>
                        You can resend the code in{" "}
                        <span className="font-medium">{smsTimer}</span> seconds.{" "}
                      </span>
                    ) : (
                      <button
                        onClick={handleResendSMSCode}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Resend Code
                      </button>
                    )}
                  </div>
                </div>
              )}

              {smsVerified && (
                <div className="mt-4 inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  SMS Verified
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
