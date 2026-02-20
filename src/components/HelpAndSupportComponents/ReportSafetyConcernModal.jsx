import React from "react";
import { useForm } from "react-hook-form";
import { UploadCloud, ChevronDown, Calendar, X } from "lucide-react";
import { Button } from "../ui/button";

export default function ReportSafetyConcernModal() {
  const {
    register,
    handleSubmit,
    // formState: { errors },
  } = useForm({
    defaultValues: {
      issueType: "",
      subject: "",
      description: "",
      occurrenceDate: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <div className="">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 flex  justify-between items-start">
        <div>
          <h2 className="text-xl font-bold text-[#1a2b47]">
            Report a Safety Concern
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Your child's safety is our top priority
          </p>
        </div>
        
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
        {/* Type of Safety Concern */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-[#4a5568]">
            Type of Safety Concern *
          </label>
          <div className="relative">
            <select
              {...register("issueType", { required: true })}
              className="w-full appearance-none bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            >
              <option value="" disabled selected>
                Select a issue type...
              </option>
              <option value="safety_1">Safety Issue Type 1</option>
              <option value="safety_2">Safety Issue Type 2</option>
            </select>
            <ChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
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
              className="w-full appearance-none bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            >
              <option value="" disabled selected>
                Brief summary of your issue
              </option>
              <option value="subject_1">Urgent Concern</option>
              <option value="subject_2">General Inquiry</option>
            </select>
            <ChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
              size={18}
            />
          </div>
        </div>

        {/* Describe what happened */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-[#4a5568]">
            Describe what happened
          </label>
          <textarea
            {...register("description", { required: true })}
            placeholder="Please provide detailed information about the safety concern..."
            rows={4}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none placeholder:text-gray-400"
          />
        </div>

        {/*  date */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-[#4a5568]">
            When did this occur?
          </label>
          <div className="relative">
            <input
              type="date"
              {...register("occurrenceDate")}
              className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all block"
            />
          </div>
        </div>

        {/* Upload Optional Evidence */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-[#4a5568]">
            Upload Optional Evidence (Optional)
          </label>
          <div className="border-2 border-dashed border-gray-100 rounded-2xl p-8 flex flex-col items-center justify-center bg-[#f8fafc]">
            <UploadCloud size={40} className="text-[#4a5568] mb-3 opacity-60" />
            <p className="text-[#1a2b47] font-semibold text-sm">
              Upload to file
            </p>
            <p className="text-gray-400 text-xs mt-1 mb-4">
              PDF, Image, Video, Document
            </p>
            <button
              type="button"
              className="bg-[#b2e2e2] hover:bg-[#a0d2d2] text-[#416a6a] text-xs font-bold px-5 py-2 rounded-lg transition-colors"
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
                    <Button className="cursor-pointer" type="submit"> Submit Safety Report</Button>
                  </div>
      </form>
      
    </div>
  );
}