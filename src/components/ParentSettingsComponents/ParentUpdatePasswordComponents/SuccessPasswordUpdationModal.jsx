import React from "react";
import Modal from "../../Common/Modal";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SuccessPasswordUpdationModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
              <p className="p-2 rounded-full border-5 border-green-500">
                <Check className="text-green-500 font-bold size-10" />
              </p>
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-900 text-center mb-3">
          Password Changed Successfully
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-center mb-8">
          Your password has been changed. You're all set to log in now.
        </p>

        {/* Go Back Button */}
        <div className="flex items-center justify-center">
          <button
            onClick={() => navigate(-1)}
            className="w-fit bg-gray-900 text-white py-3.5 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
          >
            Go Back
          </button>
        </div>
      </div>
    </Modal>
  );
}
