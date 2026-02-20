import React from "react";
import { useForm } from "react-hook-form";
import Modal from "../../Common/Modal";
import { X } from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function SetOtpModal({ onClose, isOpen, onConfirmPassword }) {
  //   const [isModalOpen, setIsModalOpen] = useState(false);
  const email =
    localStorage?.getItem("kalekneale-forget-email") || "md@gmail.com";
  
  const {
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    localStorage.removeItem("kalekneale-forget-email");
    localStorage.setItem("kalekneale-forget-email", data?.email);
    reset();
    if (data) {
      onConfirmPassword();
    }
  };
  return (
    <Modal onClose={onClose} isOpen={isOpen}>
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X />
        </button>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-1">
            OTP Verification
          </h2>
          <p className="text-lg text-gray-600">
            To ensure the safety and reliability of our community, please enter
            the 4-digit OTP sent to{" "}
            <span className="text-gray-900">{email}</span>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email Field  */}
          <div>
            <label htmlFor="otp">
              <span className="block text-base font-medium text-Primary mb-2">
                Enter 6 digit code
              </span>

              <div className="my-4">
                <InputOTP
                  onChange={(value) => setValue("otp", value)}
                  maxLength={6}
                  className={""}
                >
                  <InputOTPGroup className="flex items-center justify-between w-full!">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <InputOTPSlot
                        index={idx}
                        className="rounded-md border-l w-18! h-16! text-xl font-medium"
                      />
                    ))}
                  </InputOTPGroup>
                </InputOTP>

                {/* <input id="otp" type="hidden" {...register("otp", {required: true})}/> */}
              </div>

              <p className="text-gray-500 text-base">
                Didn't receive the code?{" "}
                <button
                  type="button"
                  className="cursor-pointer text-gray-800 underline"
                >
                  Resend Code
                </button>
              </p>
            </label>

            {errors?.otp && (
              <p className="mt-1 text-sm text-red-600">
                {errors?.phone?.message}
              </p>
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => onClose()}
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 text-base border border-[#DFE3E8] font-medium rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gray-900 text-white text-base border border-gray-900 font-medium rounded-lg hover:bg-gray-700 transition-colors cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
