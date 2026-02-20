import React from "react";
import { useForm } from "react-hook-form";
import {  UploadCloud, ChevronDown } from "lucide-react";
import { Button } from "../ui/button";

export default function SubmitIssueModal() {
  const {
    register,
    handleSubmit,
    // formState: { errors },
  } = useForm({
    defaultValues: {
      issueType: "",
      subject: "",
      description: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <div >
      {/* Modal Container */}
      <div className="bg-white w-full  rounded-lg overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold text-[#1a2b47]">
              Submit an Issue
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              We'll respond to your inquiry as quickly as possible
            </p>
          </div>
          
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Issue Type */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#4a5568]">
              Issue Type
            </label>
            <div className="relative">
              <select
                {...register("issueType", { required: true })}
                className="w-full appearance-none bg-white border border-gray-200 rounded-lg px-4 py-3  focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              >
                <option value="" disabled selected>
                  Select a issue type...
                </option>
                <option value="technical">Technical Issue</option>
                <option value="billing">Billing & Payments</option>
                <option value="account">Account Access</option>
              </select>
              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2  pointer-events-none"
                size={18}
              />
            </div>
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#4a5568]">
              Subject
            </label>
            <div className="relative">
              <select
                {...register("subject", { required: true })}
                className="w-full appearance-none bg-white border border-gray-200 rounded-lg px-4 py-3  focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              >
                <option value="" disabled selected>
                  Brief summary of your issue
                </option>
                <option value="login">Cannot log in</option>
                <option value="lesson">Lesson not loading</option>
              </select>
              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                size={18}
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#4a5568]">
              Describe Your Issue
            </label>
            <textarea
              {...register("description", { required: true })}
              placeholder="Please provide as much detail as possible..."
              rows={4}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none placeholder:text-gray-400"
            />
          </div>

          {/* File Attachment */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#4a5568]">
              Attach File (Optional)
            </label>
            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center bg-[#f8fafc]">
              <UploadCloud size={40} className="text-[#4a5568] mb-3" />
              <p className="text-[#1a2b47] font-semibold text-sm">
                Upload to file
              </p>
              <p className="text-gray-400 text-xs mt-1 mb-4">
                PDF, Image, Video, Document
              </p>
              <button
                type="button"
                className="bg-[#a2d2d2] hover:bg-[#8ebfbf] text-[#4a5568] text-xs font-bold px-4 py-2 rounded-lg transition-colors"
              >
                Upload Files
              </button>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex gap-4 pt-4 w-fit mx-auto ">
            <Button type="button" className="cursor-pointer" variant="outline">
              Cancel
            </Button>
            <Button className="cursor-pointer" type="submit">Submit Issue</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
