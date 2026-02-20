import { ChevronLeft } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";

export default function BuildProjectEducationalChallenges({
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
          Educational Challenges or Issues
        </h2>
        <p className="text-gray-600">
          We'd like to know where you think support is most needed.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What are some of the specific concerns you have regarding your child's
          learing journey? *
        </label>
        <textarea
          required
          {...register("primaryConcern", { required: true })}
          placeholder="Share your primary concerns about your child's education..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Are there particular gaps or areas where they are struggling?
        </label>
        <textarea
          {...register("learningGap", { required: true })}
          placeholder="Identify specific learning gaps or difficulties..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Are there social, emotional, or developmental aspects you'd like to
          address? *
        </label>
        <textarea
          {...register("socialNeeds", {required: true})}
          placeholder="Tell us about any social-emotional needs or goals..."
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
