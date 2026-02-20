import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

import ProgressSteps from "../../../../components/FormComponents/ProgressSteps";
import CreateAccountStep from "../../../../components/FormComponents/Step/CreateAccountStep";
import VerifyStep from "../../../../components/FormComponents/Step/VerifyStep";
import AddChildrenStep from "../../../../components/FormComponents/Step/AddChildrenStep";
import IdentityCheckStep from "../../../../components/FormComponents/Step/IdentityCheckStep";
import ConsentStep from "../../../../components/FormComponents/Step/ConsentStep";
import SafetyStep from "../../../../components/FormComponents/Step/SafetyStep";
import { Button } from "../../../../components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMultiStepFrom } from "../../../../hooks/MultiStepForm/useMultiStepFrom";

export default function OnBoardForm() {
  const navigate = useNavigate();
  const location = useLocation();

  // country from Join page
  const country = location.state?.country || "US";

  // multi step hook
  const {
    steps,
    currentStep,
    formData,
    isFirstStep,
    isLastStep,
    goToNextStep,
    goToPreviousStep,
    updateFormData,
    submitForm,
  } = useMultiStepFrom(country);

  // react-hook-form
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    trigger,
    setValue,
    reset,
    watch,
  } = useForm({
    defaultValues: {
      ...formData,
      children:
        formData.children?.length > 0
          ? formData.children
          : [
              {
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
              },
            ],
    },
  });

  // sync form data on step change
  useEffect(() => {
    reset(formData);
  }, [currentStep, formData, reset]);

  const onNext = async (data) => {
    const isValid = await trigger();
    if (!isValid) return;

    console.log(formData);

    const updatedData = { ...formData, ...data };
    updateFormData(updatedData);

    if (isLastStep) {
      submitForm(updatedData);
      navigate("/parent/success");
    } else {
      goToNextStep();
    }
  };

  //  step key
  const stepKey = steps[currentStep]?.key;

  return (
    <section className="py-10">
      {/* progress */}
      <ProgressSteps currentStep={currentStep} steps={steps} />

      <div className="w-11/12 mx-auto py-16 max-w-xl flex flex-col items-center justify-center">
        {/* step content */}
        <div className="w-full">
          {stepKey === "create" && (
            <CreateAccountStep
              register={register}
              setValue={setValue}
              watch={watch}
            />
          )}

          {stepKey === "verify" && <VerifyStep formData={formData} />}

          {stepKey === "children" && (
            <AddChildrenStep
              register={register}
              setValue={setValue}
              watch={watch}
              control={control}
              errors={errors}
            />
          )}

          {stepKey === "identity" && (
            <IdentityCheckStep
              register={register}
              setValue={setValue}
              watch={watch}
              errors={errors}
            />
          )}

          {stepKey === "consent" && (
            <ConsentStep
              country={country}
              register={register}
              watch={watch}
              errors={errors}
              formData={formData}
            />
          )}

          {stepKey === "safety" && (
            <SafetyStep
              register={register}
              watch={watch}
              errors={errors}
              country={country}
            />
          )}
        </div>

        {/* nan btn */}
        <div className="w-full mx-auto mt-14 gap-10 flex justify-center items-center">
          {!isFirstStep && (
            <Button
              type="button"
              className="w-full py-6 text-lg cursor-pointer max-w-72"
              variant="outline"
              onClick={goToPreviousStep}
            >
              <ArrowLeft /> Previous
            </Button>
          )}

          <Button
            type="button"
            className="w-full py-6 cursor-pointer text-lg max-w-72"
            onClick={handleSubmit(onNext)}
          >
            {isLastStep ? "Submit" : "Continue"}
            {!isLastStep && !isFirstStep && <ArrowRight />}
          </Button>
        </div>
      </div>
    </section>
  );
}
