// import { useState } from "react";

// export const steps = [
//   { id: "1", name: "Create Account" },
//   { id: "2", name: "Verify" },
//   { id: "3", name: "Add Children" },
//   { id: "4", name: "Identity Check" },
//   { id: "5", name: "Consent" },
//   { id: "6", name: "Safety" },
// ];

// export function useMultiStepFrom() {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [formData, setFormData] = useState({});
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const isFirstStep = currentStep === 0;
//   const isLastStep = currentStep === steps.length - 1;

//   // go to next step
//   const goToNextStep = () => {
//     if (!isLastStep) setCurrentStep((prev) => prev + 1);
//   };

//   // go to previous step
//   const goToPreviousStep = () => {
//     if (!isFirstStep) setCurrentStep((prev) => prev - 1);
//   };

//   // merge and update form data

//   const updateFormData = (newData) => {
//     setFormData((prev) => ({ ...prev, ...newData }));
//   };

//   // handle final submission

//   const submitForm = (data) => {
//     console.log("final data", data);
//     setIsSubmitted(true);
//   };

//   // reset the form
//   const resetForm = () => {
//     setFormData({});
//     setCurrentStep(0);
//     setIsSubmitted(false);
//   };

//   return {
//     currentStep,
//     formData,
//     isFirstStep,
//     isLastStep,
//     isSubmitted,
//     steps,

//     // method

//     goToNextStep,
//     goToPreviousStep,
//     updateFormData,
//     submitForm,
//     resetForm,
//   };
// }



import { useState, useMemo } from "react";

// base steps (common)
const BASE_STEPS = [
  { id: "1", name: "Create Account", key: "create" },
  { id: "2", name: "Verify", key: "verify" },
  { id: "3", name: "Add Children", key: "children" },
  { id: "4", name: "Consent", key: "consent" },
  { id: "5", name: "Safety", key: "safety" },
];

// identity step (US only)
const IDENTITY_STEP = {
  id: "4",
  name: "Identity Check",
  key: "identity",
};

export function useMultiStepFrom(country = "US") {
  // dynamic steps based on country
  const steps = useMemo(() => {
    if (country === "US") {
      return [
        BASE_STEPS[0],
        BASE_STEPS[1],
        BASE_STEPS[2],
        IDENTITY_STEP,
        BASE_STEPS[3],
        BASE_STEPS[4],
      ];
    }

    // AUS → no identity step
    return BASE_STEPS;
  }, [country]);

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  // go next
  const goToNextStep = () => {
    if (!isLastStep) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  // go previous
  const goToPreviousStep = () => {
    if (!isFirstStep) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // merge data
  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  // final submit
  const submitForm = (data) => {
    console.log("final form data ", data);
    setIsSubmitted(true);
  };

  // reset
  const resetForm = () => {
    setFormData({});
    setCurrentStep(0);
    setIsSubmitted(false);
  };

  return {
    steps,
    currentStep,
    formData,
    isFirstStep,
    isLastStep,
    isSubmitted,

    goToNextStep,
    goToPreviousStep,
    updateFormData,
    submitForm,
    resetForm,
  };
}
