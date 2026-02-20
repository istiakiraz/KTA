import React, { useState } from "react";
import ProgramDetailsEnrollModal from "./ProgramDetailsEnrollModal";
import ProgramDetailsJoinProjectModal from "./ProgramDetailsJoinProjectModal";

export default function ProgramDetailsProjectEnrollManage() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpenModal("enrollNow")}
        className="w-full bg-slate-900 text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors mb-3"
      >
        Enroll Now
      </button>

      <ProgramDetailsEnrollModal
        isOpen={openModal === "enrollNow"}
        onClose={() => setOpenModal("null")}
        onJoin={() => setOpenModal("join project")}
      />

      <ProgramDetailsJoinProjectModal
        isOpen={openModal === "join project"}
        onClose={() => setOpenModal(null)}
      />
    </>
  );
}
