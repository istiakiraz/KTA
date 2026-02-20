import { ChevronLeft } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function BuildProjectSelectMentor({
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
          Desired Outcomes for Your Child
        </h2>
        <p className="text-gray-600">
          Share your hopes and goals for your child's education.
        </p>
      </div>

      <label htmlFor="">
        <Select>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="system">System</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </label>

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
