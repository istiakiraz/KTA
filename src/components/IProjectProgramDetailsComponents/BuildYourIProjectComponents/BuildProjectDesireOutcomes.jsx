import { ChevronLeft } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";

export default function BuildProjectDesireOutcomes({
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
          Desired Outcomes for Your Child
        </h2>
        <p className="text-gray-600">
          Share your hopes and goals for your child's education.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What are your primary goals or aspirations for your child's education?
          *
        </label>
        <textarea
          required
          {...register("primaryGoals", { required: true })}
          placeholder="Share your vision for your child's educational journey..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What specific skills or attributes do you hope they will develop? *
        </label>
        <textarea
          {...register("specificSkills", { required: true })}
          placeholder="List the skills and character traits you'd like to see grow..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          How do you envision your child growing through this customized learning journey? *
        </label>
        <textarea
          {...register("customizedLearning", { required: true })}
          placeholder="Paint a picture of your child's future success..."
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
