import React from "react";

export default function InterestsSelect({ watch, index, setValue }) {
  return (
    <div>
      <label className="block font-medium text-lg text-gray-800 mb-3">
        Interests & Preferences
        <span className="block text-sm font-normal text-gray-400 mt-1">
          Select 3–5 interests that best describe your child. These will help
          personalize their learning pathway.
        </span>
      </label>

      {(() => {
        const interests = [
          "STEM",
          "Faith",
          "Arts",
          "Literacy",
          "Entrepreneurship",
          "Geography",
          "Music",
          "Nature",
          "Sports",
          "Technology",
        ];

        const selectedInterests = watch(`children.${index}.interests`) || [];

        return (
          <>
            {/* Interests Grid */}
            <div className="flex flex-wrap gap-3">
              {interests.map((item) => {
                const isSelected = selectedInterests.includes(item);
                const isDisabled = !isSelected && selectedInterests.length >= 5;

                return (
                  <label
                    key={item}
                    className={`relative ${
                      isDisabled ? "cursor-not-allowed" : "cursor-pointer"
                    }`}
                  >
                    <input
                      type="checkbox"
                      value={item}
                      checked={isSelected}
                      className="peer hidden"
                      onChange={(e) => {
                        if (e.target.checked) {
                          if (selectedInterests.length >= 5) return;
                          setValue(`children.${index}.interests`, [
                            ...selectedInterests,
                            item,
                          ]);
                        } else {
                          setValue(
                            `children.${index}.interests`,
                            selectedInterests.filter((i) => i !== item)
                          );
                        }
                      }}
                    />

                    {/* Pill */}
                    <div
                      className={`
                    px-4 py-2 rounded-sm border text-sm font-medium
                    transition-all select-none
                    ${
                      isSelected
                        ? "bg-primary text-white border-primary"
                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }
                    ${isDisabled ? "opacity-50" : ""}
                  `}
                    >
                      {item}
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Counter */}
            <div className="text-sm text-gray-500 mt-3">
              {selectedInterests.length} of 5 selected
            </div>
          </>
        );
      })()}
    </div>
  );
}
