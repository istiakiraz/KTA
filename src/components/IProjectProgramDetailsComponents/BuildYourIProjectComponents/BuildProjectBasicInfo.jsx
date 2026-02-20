import { ChevronLeft } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function BuildProjectBasicInfo({ nextStep, updateFormData }) {
  const { register, handleSubmit, setValue } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    updateFormData(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Basic Information
        </h2>
        <p className="text-gray-600">
          Please share your contact and student details to begin.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Name (Parent/Guardian)*
        </label>
        <input
          type="text"
          {...register("parentName", { required: true })}
          placeholder="Enter your full name"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email Address*
        </label>
        <input
          type="email"
          {...register("email", { required: true })}
          placeholder="Enter your email address"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent"
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Phone Number*
        </label>
        <div className="flex gap-2">
          <Select onValueChange={(value) => setValue("countryCode", value)}>
            <SelectTrigger className="w-[100px] px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent">
              <SelectValue placeholder="+1" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="+1">+1</SelectItem>
              <SelectItem value="+44">+44</SelectItem>
              <SelectItem value="+61">+61</SelectItem>
              <SelectItem value="+91">+91</SelectItem>
            </SelectContent>
          </Select>

          <input
            type="tel"
            {...register("phoneNumber", { required: true })}
            placeholder="Phone number"
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Child's Name*
        </label>
        <input
          type="text"
          {...register("childName", { required: true })}
          placeholder="Enter your child's name"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age*
          </label>
          <input
            type="number"
            {...register("age", { required: true })}
            placeholder="Enter your child age"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date of Birth *
          </label>
          <input
            type="text"
            {...register("dateOfBirth", { required: true })}
            placeholder="DD/MM/YYYY"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Current Grade Level*
        </label>

        <Select onValueChange={(value) => setValue("gradeLevel", value)}>
          <SelectTrigger className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent">
            <SelectValue placeholder="Select grade" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="kindergarten">Kindergarten</SelectItem>
            <SelectItem value="grade1">Grade 1</SelectItem>
            <SelectItem value="grade2">Grade 2</SelectItem>
            <SelectItem value="grade3">Grade 3</SelectItem>
            <SelectItem value="grade4">Grade 4</SelectItem>
            <SelectItem value="grade5">Grade 5</SelectItem>
            <SelectItem value="grade6">Grade 6</SelectItem>
            <SelectItem value="grade7">Grade 7</SelectItem>
            <SelectItem value="grade8">Grade 8</SelectItem>
            <SelectItem value="grade9">Grade 9</SelectItem>
            <SelectItem value="grade10">Grade 10</SelectItem>
            <SelectItem value="grade11">Grade 11</SelectItem>
            <SelectItem value="grade12">Grade 12</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Required Curriculum (for homeschooling registration) *
        </label>
        <input
          type="text"
          {...register("curriculum", { required: true })}
          placeholder="e.g., Australian Curriculum, Common Core, etc."
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country*
          </label>

          <Select onValueChange={(value) => setValue("country", value)}>
            <SelectTrigger className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent">
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
              <SelectItem value="au">Australia</SelectItem>
              <SelectItem value="ca">Canada</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State*
          </label>

          <Select onValueChange={(value) => setValue("state", value)}>
            <SelectTrigger className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e293b] focus:border-transparent">
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ca">California</SelectItem>
              <SelectItem value="ny">New York</SelectItem>
              <SelectItem value="tx">Texas</SelectItem>
              <SelectItem value="fl">Florida</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-[#1e293b] text-white py-3 rounded-lg font-medium hover:bg-[#334155] transition-colors"
      >
        Continue
      </button>
    </form>
  );
}
