import { useEffect, useState } from "react";

const grades = ["Kindergarten", "Grade 1", "Grade 2", "Grade 3"];

export default function GradeSelect({
  index,
  setValue,
  register,
  errors,
  watch,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedValue = watch(`children.${index}.grade`);

  useEffect(() => {
    //  register the field
    register(`children.${index}.grade`, {
      required: "Grade is required",
    });
  }, [register, index]);

  const handleSelect = (grade) => {
    //  update the value
    setValue(`children.${index}.grade`, grade, {
      shouldDirty: true,
      shouldValidate: true,
      shouldTouch: true,
    });
    setIsOpen(false);
  };

  const hasError = errors?.children?.[index]?.grade;

  return (
    <div className="relative w-full">
      <label className="block font-medium text-gray-700 mb-2">
        Year / Grade Level
      </label>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-3 text-left border rounded-md bg-white transition-colors
          ${
            hasError ? "border-red-500 ring-1 ring-red-500" : "border-gray-300"
          } 
          ${isOpen ? "ring-2 ring-primary border-primary" : ""}
          hover:bg-gray-50`}
      >
        <span className={!selectedValue ? "text-gray-400" : "text-gray-800"}>
          {selectedValue || "Select grade level"}
        </span>

        <svg
          className={`w-5 h-5 float-right transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          {/* overlay to close dropdown */}
          <div
            className="fixed inset-0 z-20"
            onClick={() => setIsOpen(false)}
          ></div>

          <ul className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded shadow-lg max-h-60 overflow-auto">
            {grades.map((grade) => (
              <li
                key={grade}
                onClick={() => handleSelect(grade)}
                className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-white transition-colors"
              >
                {grade}
              </li>
            ))}
          </ul>
        </>
      )}

      {hasError && (
        <p className="mt-1 text-xs text-red-500 font-medium">
          {hasError.message}
        </p>
      )}
    </div>
  );
}
