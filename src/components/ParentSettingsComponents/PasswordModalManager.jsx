import { useState } from "react";
import UpdatePasswordModal from "./ParentUpdatePasswordComponents/UpdatePasswordModal";
import ForgetPasswordModal from "./ParentUpdatePasswordComponents/ForgetPasswordModal";
import SetOtpModal from "./ParentUpdatePasswordComponents/SetOtpModal";
import ConfirmPasswordModal from "./ParentUpdatePasswordComponents/ConfirmPasswordModal";
import SuccessPasswordUpdationModal from "./ParentUpdatePasswordComponents/SuccessPasswordUpdationModal";

export default function PasswordModalManager() {
  const [openModal, setOpenModal] = useState(null);

  return (
    <>
      <button
        onClick={() => setOpenModal("update")}
        className="px-4 py-2 bg-black text-white rounded-lg"
      >
        Update Password
      </button>

      <UpdatePasswordModal
        isOpen={openModal === "update"}
        onClose={() => setOpenModal(null)}
        onForget={() => setOpenModal("forget")}
      />

      <ForgetPasswordModal
        isOpen={openModal === "forget"}
        onClose={() => setOpenModal(null)}
        onOtp={() => setOpenModal("otp")}
      />

      <SetOtpModal
        isOpen={openModal === "otp"}
        onClose={() => setOpenModal(null)}
        onConfirmPassword={() => setOpenModal("newPassword")}
      />

      <ConfirmPasswordModal
        isOpen={openModal === "newPassword"}
        onClose={() => setOpenModal(null)}
        onSuccess={() => setOpenModal("success")}
      />

      <SuccessPasswordUpdationModal
        isOpen={openModal === "success"}
        onClose={() => setOpenModal(null)}
      />

      {/* <UpdatePasswordModal
        isOpen={openModal === "update"}
        onClose={() => setOpenModal(null)}
        onForget={() => setOpenModal("forget")}
      />
      

      <ForgetPasswordModal
        isOpen={openModal === "forget"}
        onClose={() => setOpenModal(null)}
        onOtp={() => setOpenModal("otp")}
      /> */}
    </>
  );
}
