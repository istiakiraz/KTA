import React, { useEffect } from "react";
import { Controller, useFieldArray } from "react-hook-form";
import { Button } from "../../ui/button";

import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { differenceInYears, format } from "date-fns";
import { CalendarIcon, Dot } from "lucide-react";

import avatarImg1 from "../../../assets/Img/avator1.png";
import avatarImg2 from "../../../assets/Img/avator2.png";
import avatarImg3 from "../../../assets/Img/avator3.png";
import avatarImg4 from "../../../assets/Img/avator4.png";
import avatarImg5 from "../../../assets/Img/avator5.png";
import avatarImg6 from "../../../assets/Img/avator6.png";
import avatarImg7 from "../../../assets/Img/avator7.png";
import avatarImg8 from "../../../assets/Img/avator8.png";
import avatarImg9 from "../../../assets/Img/avator9.png";
import avatarImg10 from "../../../assets/Img/avator10.png";
import GradeSelect from "../../Inputs/GradeSelect";
import InterestsSelect from "../../Inputs/InterestsSelect";
import Personalization from "../../Inputs/Personalization";

const avatars = [
  avatarImg1,
  avatarImg2,
  avatarImg3,
  avatarImg4,
  avatarImg5,
  avatarImg6,
  avatarImg7,
  avatarImg8,
  avatarImg9,
  avatarImg10,
];

export default function AddChildrenStep({
  control,
  register,
  setValue,
  watch,
  errors,
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "children",
  });

  useEffect(() => {
    if (fields.length === 0) {
      append({
        fullName: "",
        dob: "",
        grade: "",
        interests: [],
        learningStyle: "",
        goals: [],
        projectInterest: [],
        pace: "",
        futureAspiration: "",
        avatar: null,
      });
    }
  }, [fields, append]);

  const children = watch("children");

  return (
    <div className="space-y-8 w-full">
      <div>
        <h2 className="text-3xl mb-2 font-semibold">3. Add Your Children</h2>
        <p className="text-gray-600">
          Set up your secure account to mange your family’s learning journey.
        </p>
      </div>

      {fields.map((field, index) => (
        <div className="border shadow rounded-lg ">
          {/* Header */}
          <div className="flex bg-gray-200 pt-6 px-6 pb-4 rounded-t-lg justify-between items-center">
            <h3 className="font-semibold text-primary">Child {index + 1}</h3>
            {fields.length > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => remove(index)}
              >
                Remove
              </Button>
            )}
          </div>

          <div key={field.id} className=" p-6 space-y-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label
                htmlFor="fullName"
                className="block font-medium text-gray-700"
              >
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                {...register(`children.${index}.fullName`, { required: true })}
                placeholder="Enter child's full name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition"
              />
            </div>

            {/* Date of Birth  */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Date Of Birth
              </label>
              <Controller
                control={control}
                name={`children.${index}.dob`}
                rules={{ required: "Date of birth is required" }}
                render={({ field, fieldState }) => (
                  <>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal p-3 h-12"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span className="text-muted-foreground">
                              mm/dd/yyyy
                            </span>
                          )}
                        </Button>
                      </PopoverTrigger>

                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>

                    {/*  error message */}
                    {fieldState.error && (
                      <p className="text-sm text-red-500 mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>

            {/* Grade */}
            <GradeSelect
              index={index}
              setValue={setValue}
              error={errors}
              watch={watch}
              control={control}
              register={register}
            />

            {/* Interests */}

            <InterestsSelect index={index} setValue={setValue} watch={watch} />

            <h3 className="text-xl font-semibold">Personalization options</h3>

            {/* Learning Style */}

            <Controller
              control={control}
              name={`children.${index}.learningStyle`}
              render={({ field }) => (
                <Personalization
                  title="Learning Style"
                  options={[
                    "Visual",
                    "Auditory",
                    "Reading",
                    "Writing",
                    "Kinesthetic",
                  ]}
                  value={field.value || []}
                  onChange={field.onChange}
                />
              )}
            />

            {/* Faith Formation Goals*/}

            <Controller
              control={control}
              name={`children.${index}.goals`}
              render={({ field }) => (
                <Personalization
                  title="Faith Formation Goals"
                  options={[
                    "Academic Excellence",
                    "Character Growth",
                    "Service Projects",
                  ]}
                  value={field.value || []}
                  onChange={field.onChange}
                />
              )}
            />

            {/* Project Interests */}

            <Controller
              control={control}
              name={`children.${index}.projectInterest`}
              render={({ field }) => (
                <Personalization
                  title="Project Interests"
                  options={[
                    "Technology",
                    "Animals",
                    "Nature",
                    "Storytelling",
                    "Innovation",
                  ]}
                  value={field.value || []}
                  onChange={field.onChange}
                />
              )}
            />

            {/* Pace Preference*/}

            <Controller
              control={control}
              name={`children.${index}.pace`}
              render={({ field }) => (
                <Personalization
                  title="Pace Preference"
                  options={["Self-paced", "Weekly rhythm", "Intensive"]}
                  value={field.value || []}
                  onChange={field.onChange}
                />
              )}
            />

            {/* Future Aspiration */}

            <div>
              <label
                htmlFor="fullName"
                className="block font-medium mb-2 text-gray-700"
              >
                Future Aspirations
              </label>
              <input
                {...register(`children.${index}.futureAspiration`)}
                placeholder="e.g, Engineer, Author, Vet, Missionary"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition"
              />
            </div>

            {/* Avatar */}
            <div>
              <p className="font-medium mb-2">Avatar Selection</p>
              <div className="flex gap-2 flex-wrap">
                {avatars.map((avatar) => (
                  <button
                    type="button"
                    key={avatar}
                    className="text-2xl border rounded p-2"
                    onClick={() => setValue(`children.${index}.avatar`, avatar)}
                  >
                    <img src={avatar} alt="" />
                  </button>
                ))}
              </div>
            </div>

            {/* preview */}

       {children?.[index]?.avatar && (
  <div>
    <p className="font-semibold mb-2">Preview</p>
    <div className="bg-gray-50 p-4 flex items-start gap-5 rounded">
      <img src={children?.[index]?.avatar} alt="avatar img" />
      <div>
        <p className="font-bold">{children?.[index]?.fullName}</p>

        <span className="flex gap-1 items-center">
          <p>
            age{" "}
            {children?.[index]?.dob
              ? differenceInYears(new Date(), new Date(children[index].dob))
              : "-"}
          </p>
          <Dot />
          <p>{children?.[index]?.grade}</p>
        </span>
      </div>
    </div>
  </div>
)}

          </div>
        </div>
      ))}

      {/* Add Child */}
      <Button
        type="button"
        onClick={() =>
          append({
            fullName: "",
            dob: "",
            grade: "",
            interests: [],
            learningStyle: "",
            goals: [],
            projectInterest: [],
            pace: "",
            futureAspiration: "",
            avatar: null,
          })
        }
      >
        + Add Another Child
      </Button>
    </div>
  );
}
