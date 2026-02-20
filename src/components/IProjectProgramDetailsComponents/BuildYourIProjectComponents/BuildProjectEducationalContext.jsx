import { ChevronLeft } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";

export default function BuildProjectEducationalContext({
  prevStep,
  updateFormData,
  nextStep,
}) {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    if (data) {
      updateFormData(data);
      nextStep();
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Current Educational Context
        </h2>
        <p className="text-gray-600">
          Tell us about your child's current learning environment.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Describe your child's current educational setup* <span className="text-gray-500">(e.g., traditional
          school, homeschooling, hybrid learning)</span>
        </label>
        <textarea
          required
          {...register("educationalSetup", {required: true})}
          placeholder="Tell us about how your child is currently learning..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What is working well in their current setup? *
        </label>
        <textarea
          {...register("setupWorking", { required: true })}
          placeholder="Share the positive aspects of your child's current education..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What are some of the challenges or obstacles they face in their current educational journey? *
        </label>
        <textarea
          {...register("obstacles", {required: true})}
          placeholder="Help us understand what could be improved..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent resize-none"
        />
      </div>

      <div className="flex gap-4">
        <button
          type="button"
          onClick={prevStep}
          className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft size={20} />
          Previous
        </button>
        <button
          type="submit"
          className="flex-1 bg-[#1e293b] text-white py-3 rounded-lg font-medium hover:bg-[#334155] transition-colors"
        >
          Continue →
        </button>
      </div>
    </form>
  );
}
