import React from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Globe,
  FlaskConical,
  BookOpen,
  Landmark,
  Leaf,
  Palette,
  Briefcase,
  Lightbulb,
  Check,
  ChevronLeft,
} from "lucide-react";

// --- Configuration ---
const TOPICS = [
  { id: "world_cultures", label: "World Cultures and Geography", icon: Globe },
  { id: "science_tech", label: "Science and Technology", icon: FlaskConical },
  { id: "literature", label: "Literature and Storytelling", icon: BookOpen },
  { id: "history", label: "History and Civilisations", icon: Landmark },
  { id: "nature", label: "Nature and Wildlife", icon: Leaf },
  { id: "arts", label: "Arts and Creativity", icon: Palette },
  { id: "business", label: "Business and Entrepreneurship", icon: Briefcase },
  { id: "innovation", label: "Innovation and Invention", icon: Lightbulb },
];

const SESSION_OPTIONS = [
  {
    id: "none",
    label:
      "None, I just want the personalized iProject learning plan with email support to implement myself",
  },
  {
    id: "daily",
    label:
      "I would like a face to face session each day fo the school week (5 days) to support my child(ren) through their learning",
  },
  {
    id: "inbetween",
    label: "Something in between/Would like to explore options",
  },
];

const INTEREST_FIELDS = [
  {
    name: "explorationQuestions",
    label:
      "What specific questions or areas within this topic would you love to explore further?",
    placeholder: "What questions keep your child curious?",
    required: "This field is required",
  },
  {
    name: "interestReason",
    label: "What is it about this topic that interests you the most? Why?",
    placeholder: "Help us understand the passion behind the interest...",
    required: "This field is required",
  },
  {
    name: "skillsToTry",
    label:
      "Are there skills or activities related to this topic that you'd like to try?",
    placeholder: "What would your child like to learn to do?",
    required: false,
  },
];

// --- Sub-components ---

const CheckboxTopic = ({ label, icon: Icon, checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-base font-medium transition-all duration-150 w-full text-left
      ${checked ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"}`}
  >
    <div
      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${checked ? "bg-blue-500 border-blue-500" : "border-gray-300 bg-white"}`}
    >
      {checked && <Check size={11} color="white" strokeWidth={3} />}
    </div>
    <Icon size={15} className={checked ? "text-blue-500" : "text-gray-400"} />
    <span className="leading-tight">{label}</span>
  </button>
);

const RadioOption = ({ label, value, selected, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(value)}
    className="flex items-start gap-3 text-left w-full group"
  >
    <div
      className={`mt-0.5 w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors ${selected ? "border-blue-500" : "border-gray-300 group-hover:border-gray-400"}`}
    >
      {selected && <div className="w-2 h-2 rounded-full bg-blue-500" />}
    </div>
    <span
      className={`text-base leading-snug ${selected ? "text-gray-800 font-medium" : "text-gray-600"}`}
    >
      {label}
    </span>
  </button>
);

const TextAreaField = ({
  label,
  name,
  register,
  required,
  placeholder,
  error,
}) => (
  <div>
    <label className="text-base font-medium text-gray-600 block mb-1">
      {label}
    </label>
    <textarea
      {...register(name, { required })}
      rows={3}
      placeholder={placeholder}
      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition resize-none"
    />
    {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
  </div>
);

// --- Main Component ---

export default function BuildProjectTopicExplorartion({
  prevStep,
  updateFormData,
  nextStep,
}) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    if (data) {
      updateFormData(data);
      nextStep();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Broad Topics */}
      <section>
        <h2 className="text-lg font-semibold text-gray-800 mb-3">
          Broad Topics of Interest <span className="text-red-500">*</span>
        </h2>
        <Controller
          name="topics"
          control={control}
          rules={{
            validate: (val) =>
              Object.values(val || {}).some(Boolean) ||
              "Please select at least one topic",
          }}
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-3">
              {TOPICS.map(({ id, label, icon }) => (
                <CheckboxTopic
                  key={id}
                  label={label}
                  icon={icon}
                  checked={!!field.value?.[id]}
                  onChange={(checked) =>
                    field.onChange({ ...field.value, [id]: checked })
                  }
                />
              ))}
            </div>
          )}
        />
        {errors.topics && (
          <p className="text-red-500 text-xs mt-1">{errors.topics.message}</p>
        )}

        <div className="mt-3">
          <label className="text-base text-gray-500 mb-1 block">
            Other topics
          </label>
          <input
            {...register("otherTopics")}
            placeholder="Enter other topics of interest..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
          />
        </div>
      </section>

      {/* Interest Exploration */}
      <section>
        <h2 className="text-base font-semibold text-gray-800 mb-4">
          Interest Exploration <span className="text-red-500">*</span>
        </h2>
        <div className="space-y-4">
          {INTEREST_FIELDS.map((field) => (
            <TextAreaField
              key={field.name}
              {...field}
              register={register}
              error={errors[field.name]}
            />
          ))}
        </div>
      </section>

      {/* Session Frequency */}
      <section>
        <h2 className="text-base font-medium text-gray-600 mb-3">
          How frequently are you thinking you'd like 1:1 sessions?{" "}
          <span className="text-red-500">*</span>
        </h2>
        <Controller
          name="sessionFrequency"
          control={control}
          rules={{ required: "Please select an option" }}
          render={({ field }) => (
            <div className="space-y-3">
              {SESSION_OPTIONS.map((opt) => (
                <RadioOption
                  key={opt.id}
                  label={opt.label}
                  value={opt.id}
                  selected={field.value === opt.id}
                  onChange={field.onChange}
                />
              ))}
            </div>
          )}
        />
        {errors.sessionFrequency && (
          <p className="text-red-500 text-xs mt-2">
            {errors.sessionFrequency.message}
          </p>
        )}
      </section>

      {/* Acknowledgement */}
      <section>
        <Controller
          name="acknowledge"
          control={control}
          rules={{ required: "You must acknowledge this to continue" }}
          render={({ field }) => (
            <button
              type="button"
              onClick={() => field.onChange(!field.value)}
              className={`flex items-start gap-3 w-full text-left p-3 rounded-lg border transition-colors ${field.value ? "border-blue-200 bg-blue-50" : "border-gray-200 bg-gray-50"}`}
            >
              <div
                className={`mt-0.5 w-4 h-4 rounded border shrink-0 flex items-center justify-center transition-colors ${field.value ? "bg-blue-500 border-blue-500" : "border-gray-300 bg-white"}`}
              >
                {field.value && (
                  <Check size={10} color="white" strokeWidth={3} />
                )}
              </div>
              <span className="text-base text-gray-600 leading-snug">
                I acknowledge that all topics in this learning journey will be
                designed with a Christian worldview related to the educational
                ethos of iProject International.
              </span>
            </button>
          )}
        />
        {errors.acknowledge && (
          <p className="text-red-500 text-xs mt-1">
            {errors.acknowledge.message}
          </p>
        )}
      </section>

      {/* Navigation Buttons */}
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
