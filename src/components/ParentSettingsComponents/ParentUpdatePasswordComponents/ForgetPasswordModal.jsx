import React from "react";
import { useForm } from "react-hook-form";
import Modal from "../../Common/Modal";
import { X } from "lucide-react";

export default function ForgetPasswordModal({ isOpen, onClose, onOtp }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    localStorage.setItem("kalekneale-forget-email", data?.email);
    reset();
    if(data){
      onOtp();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-1">
            Forget Password
          </h2>
          <p className="text-lg text-gray-600">
            Enter your email to reset your password and get back to making
            change
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email Field  */}
          <div>
            <label
              htmlFor="email"
              className="block text-base font-medium text-Primary mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email", { required: true })}
              placeholder={"enter your email"}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
            />

            {errors?.email && (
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
              Save
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
