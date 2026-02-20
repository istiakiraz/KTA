import React, { useEffect, useState } from "react";
import { Dot, Info, Shield } from "lucide-react";
import UserSvg from "../../Svg/UserSvg";

export default function ConsentStep({ register, watch, errors, country, formData,}) {
  // verification method from Step 4
  const verificationMethod = watch("verificationMethod");

  // determine which UI to show
  const isSignedConsent = verificationMethod === "signed-consent";
  const isGovIdOrMicro = verificationMethod === "gov-id" || verificationMethod === "micro-charge";

  const childDob = new Date(formData.children[0].dob);

  // check device ip
  const [ip, setIp] = useState("Loading...");

  useEffect(() => {
    fetch("https://api.ipify.org?format=json")
      .then((res) => res.json())
      .then((data) => setIp(data.ip))
      .catch(() => setIp("Unavailable"));
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* step Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#1e293b]">
          <span>{country === "AUS" ? "4." : "5."}</span> Parental/Guardian
          Digital Consent
        </h2>
      </div>

      {/* condition 1 : if user from Aus */}
      {country === "AUS" && (
        <div>
          <div className="bg-blue-50 border border-blue-100 p-4 flex gap-2 items-start rounded-lg ">
            <span>
              <Shield />
            </span>
            <p className="text-blue-400 text-sm">
              This digital consent form establishes your authorization for your
              child’s participation in KTA+ programs and our data handling
              practices, in line with Australian child safety laws.
            </p>
          </div>

          {/* user info */}
          <div className="my-4 flex gap-4 items-center ">
            {/* child info */}
            <div className="p-3 rounded-lg bg-gray-50 w-full border-gray-200 border ">
              <div className="flex items-center gap-1">
                <UserSvg />{" "}
                <p className="text-lg font-medium">Children’s Details</p>
              </div>

              <div className="flex gap-2 items-center text-sm mt-4 mb-2">
                <strong>Name:</strong>{" "}
                <p className="text-gray-600">{formData.children[0].fullName}</p>
              </div>
              <div className="flex gap-2 items-center text-sm mb-2">
                <strong>Date of Birth:</strong>{" "}
                <p className="text-gray-600">
                  {childDob.toLocaleDateString("en-GB")}
                </p>
              </div>
              <div className="flex gap-2 items-center text-sm  mb-2">
                <strong>Programs:</strong>{" "}
                <p className="text-gray-600">{formData.children[0].grade}</p>
              </div>
            </div>

            {/* parent info */}

            <div className="p-3 rounded-lg bg-gray-50 w-full border-gray-200 border ">
              <div className="flex items-center gap-1">
                <UserSvg />{" "}
                <p className="text-lg font-medium">Parent Details</p>
              </div>

              <div className="flex gap-2 items-center text-sm mt-4 mb-2">
                <strong>Name:</strong>{" "}
                <p className="text-gray-600">{formData.fullName}</p>
              </div>
              <div className="flex gap-2 items-center text-sm mb-2">
                <strong>Email:</strong>{" "}
                <p className="text-gray-600">{formData.email}</p>
              </div>
              <div className="flex gap-2 items-center text-sm  mb-2">
                <strong>Phone:</strong>{" "}
                <p className="text-gray-600">
                  {formData.countryCode + formData.phoneNumber}
                </p>
              </div>
            </div>
          </div>

          {/* Consent Items */}

          <div className="space-y-6 my-4">
            <h3 className="font-medium text-lg">
              Consent Items (AU Compliance)
            </h3>

            {/* Parent Responsibility */}
            <label className="flex items-start border-l-4 border-l-green-600 gap-3 border p-4 rounded-lg">
              <input
                type="checkbox"
                {...register("consent.parentResponsibility", {
                  required: "Parent responsibility consent is required",
                })}
              />
              <span>
                <strong>Parental Responsibility</strong>
                <p className="text-sm text-gray-600">
                  I confirm that I am the parent/legal guardian of the child
                  named above, and I will maintain oversight of my child’s
                  account, enrolments, and activity.
                </p>
                {errors?.consent?.parentResponsibility && (
                  <p className="text-red-500 text-sm">
                    {errors.consent.parentResponsibility.message}
                  </p>
                )}
              </span>
            </label>

            {/* Online Child Safety */}
            <label className="flex items-start gap-3 border-l-4 border-l-green-600 border p-4 rounded-lg">
              <input
                type="checkbox"
                {...register("consent.onlineSafety", {
                  required: "Online child safety consent is required",
                })}
              />
              <span>
                <strong>Online Child Safety</strong>
                <p className="text-sm text-gray-600">
                  I consent to my child participating in moderated online
                  classes, communities, and project activities within KTA+. I
                  understand mandatory reporting obligations may apply if safety
                  concerns are raised.
                </p>
                {errors?.consent?.onlineSafety && (
                  <p className="text-red-500 text-sm">
                    {errors.consent.onlineSafety.message}
                  </p>
                )}
              </span>
            </label>

            {/* Privacy & Data Collection */}
            <label className="flex items-start border-l-4 border-l-green-600 gap-3 border p-4 rounded-lg">
              <input
                type="checkbox"
                {...register("consent.privacy", {
                  required: "Privacy consent is required",
                })}
              />
              <span>
                <strong>Privacy & Data Collection</strong>
                <p className="text-sm text-gray-600">
                  I consent to The Transformation Network collecting and using
                  my child’s personal information in accordance with the Privacy
                  Act 1988 (Cth) and the organization's Privacy Policy.
                </p>
                {errors?.consent?.privacy && (
                  <p className="text-red-500 text-sm">
                    {errors.consent.privacy.message}
                  </p>
                )}
              </span>
            </label>

            {/* Educational Content */}
            <label className="flex items-start border-l-4 border-l-green-600 gap-3 border p-4 rounded-lg">
              <input
                type="checkbox"
                {...register("consent.educationalContent", {
                  required: "Educational content consent is required",
                })}
              />
              <span>
                <strong>Educational Content</strong>
                <p className="text-sm text-gray-600">
                  I consent to my child accessing curriculum, lessons, and
                  resources hosted on KTA+.
                </p>
                {errors?.consent?.educationalContent && (
                  <p className="text-red-500 text-sm">
                    {errors.consent.educationalContent.message}
                  </p>
                )}
              </span>
            </label>

            {/* Technology Use */}
            <label className="flex items-start border-l-4 border-l-green-600 gap-3 border p-4 rounded-lg">
              <input
                type="checkbox"
                {...register("consent.technologyUse", {
                  required: "Technology use consent is required",
                })}
              />
              <span>
                <strong>Technology Use</strong>
                <p className="text-sm text-gray-600">
                  I accept responsibility for providing safe home technology and
                  internet access for my child’s participation.
                </p>
                {errors?.consent?.technologyUse && (
                  <p className="text-red-500 text-sm">
                    {errors.consent.technologyUse.message}
                  </p>
                )}
              </span>
            </label>

            {/* Withdrawal of Consent */}
            <label className="flex items-start border-l-4 border-l-green-600 gap-3 border p-4 rounded-lg">
              <input
                type="checkbox"
                {...register("consent.withdrawal", {
                  required: "Withdrawal acknowledgement is required",
                })}
              />
              <span>
                <strong>Withdrawal of Consent</strong>
                <p className="text-sm text-gray-600">
                  I understand I can withdraw consent at any time by written
                  notice to The Transformation Network.
                </p>
                {errors?.consent?.withdrawal && (
                  <p className="text-red-500 text-sm">
                    {errors.consent.withdrawal.message}
                  </p>
                )}
              </span>
            </label>

            {/* Digital Signature Acknowledgement */}
            <label className="flex items-start gap-3 border border-blue-100 p-4 rounded-lg bg-blue-50">
              <span>
                <strong>Digital Signature Acknowledgement</strong>
                <p className=" my-2 text-primary ">I acknowledge that:</p>
                <ul className="text-sm text-gray-600">
                  <li className="flex items-center gap-1">
                    <Dot /> This digital consent is legally binding and
                    equivalent to my written signature
                  </li>
                  <li className="flex items-center gap-1">
                    <Dot /> I have read and understood all consent items above
                  </li>
                  <li className="flex items-center gap-1">
                    <Dot /> I am the parent or legal guardian of the child(ren)
                    listed
                  </li>
                  <li className="flex items-center gap-1">
                    <Dot /> I have the authority to provide this consent
                  </li>
                  <li className="flex items-center gap-1">
                    <Dot /> I can withdraw this consent at any time by
                    contacting support
                  </li>
                </ul>
              </span>
            </label>

            <label className=" inline-block w-full gap-3 border border-gray-200 p-4 rounded-lg bg-gray-50">
              <h5 className="mb-4 font-bold">
                Digital Signature Acknowledgement
              </h5>

              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold">Parent/Guardian Name:</p>
                  <p className="text-gray-600 mt-1">{formData.fullName}</p>
                </div>

                <div>
                  <p>Date: </p>
                  <p className="text-gray-600 mt-1">
                    {new Date().toLocaleDateString("en-GB")}
                  </p>
                </div>
                <div>
                  <p>IP Address </p>
                  <p className="text-gray-600 mt-1">{ip}</p>
                </div>
              </div>
            </label>
          </div>
        </div>
      )}

      {/* condition 2: if user uploaded a file in Step 4 (Signed Consent) */}
      {isSignedConsent && (
        <div className="bg-white border border-slate-200 border-l-4 border-l-[#10b981] p-5 rounded-lg flex gap-4 shadow-sm">
          <div className="text-xl">👍</div>
          <div className="space-y-1">
            <h4 className="font-bold text-[#334155] text-lg">
              Signed Consent Received
            </h4>
            <p className="text-slate-500 text-sm leading-relaxed">
              We've received your signed COPPA consent form. No further action
              is required at this step.
            </p>
          </div>
        </div>
      )}

      {/* condition 3: if user chose Gov ID or Micro-charge in Step 4 */}
      {isGovIdOrMicro && (
        <div className="space-y-8">
          {/* Info Box */}
          <div className="bg-[#f8fafc] border border-slate-100 p-4 rounded-lg flex gap-3 items-start">
            <Info className="w-5 h-5 text-[#475569] mt-0.5" />
            <p className="text-[#475569] text-sm leading-relaxed">
              Your consent will be securely logged with timestamp, IP address,
              and device information.
            </p>
          </div>

          {/* Checkbox Section */}
          <div className="flex items-start gap-3 px-1">
            <div className="flex items-center h-6">
              <input
                id="digital-consent"
                type="checkbox"
                className={`w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer ${
                  errors?.digitalConsent
                    ? "border-red-500 ring-1 ring-red-500"
                    : ""
                }`}
                {...register("digitalConsent", {
                  required: "You must provide consent to continue",
                })}
              />
            </div>
            <label
              htmlFor="digital-consent"
              className="text-[#334155] text-[15px] leading-snug cursor-pointer select-none"
            >
              I confirm I am the parent/legal guardian and give permission for
              my child to use KTA+.
            </label>
          </div>

          {errors?.digitalConsent && (
            <p className="text-red-500 text-xs font-medium pl-8">
              - {errors.digitalConsent.message}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
