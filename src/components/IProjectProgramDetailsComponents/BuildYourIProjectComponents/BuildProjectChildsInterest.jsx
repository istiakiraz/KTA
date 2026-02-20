import React from "react";
import Container from "../../Common/Container";
import { useForm } from "react-hook-form";
import { ChevronLeft } from "lucide-react";

export default function BuildProjectChildsInterest({
  prevStep,
  nextStep,
  updateFormData,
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
          Your Child's Interests
        </h2>
        <p className="text-gray-600">
          Help us understand what inspires your child.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What activities, topics, or hobbies does your child enjoy? *
        </label>
        <textarea
          required
          {...register("hobbies")}
          placeholder="Share the things that light up your child's curiosity..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What are your child's current strengths or areas they excel in?
        </label>
        <textarea
          {...register("abilities", { required: true })}
          placeholder="Tell us about your child's talents and natural abilities..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Are there particular skills or subjects you'd like your child to
          develop further? *
        </label>
        <textarea
          {...register("skills")}
          placeholder="Share areas where you'd like to see growth..."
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
