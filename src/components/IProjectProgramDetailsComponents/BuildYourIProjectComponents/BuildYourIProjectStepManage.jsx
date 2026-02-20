import React, { createContext, useContext, useState } from "react";
import { ChevronLeft, Check } from "lucide-react";
import Container from "../../Common/Container";
import BuildProjectBasicInfo from "./BuildProjectBasicInfo";
import { useForm } from "react-hook-form";
import BuildProjectChildsInterest from "./BuildProjectChildsInterest";
import BuildProjectEducationalContext from "./BuildProjectEducationalContext";
import BuildProjectEducationalChallenges from "./BuildProjectEducationalChallenges";
import BuildProjectDesireOutcomes from "./BuildProjectDesireOutcomes";
import BuildProjectTopicExplorartion from "./BuildProjectTopicExplorartion";

// Form Context
const FormContext = createContext();

const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within FormProvider");
  }
  return context;
};

const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    // Step 1: Basic Information
    parentName: "",
    email: "",
    phoneCountry: "+1",
    phoneNumber: "",
    childName: "",
    age: "",
    dateOfBirth: "",
    gradeLevel: "",
    curriculum: "",
    country: "",
    state: "",
    // Step 2: Child's Interests
    activities: "",
    strengths: "",
    developmentAreas: "",
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 8;

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const getProgress = () => {
    return Math.round((currentStep / totalSteps) * 100);
  };

  return (
    <FormContext.Provider
      value={{
        formData,
        updateFormData,
        currentStep,
        totalSteps,
        nextStep,
        prevStep,
        getProgress,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};

// Progress Bar Component
const ProgressBar = () => {
  const { currentStep, totalSteps, getProgress } = useFormContext();

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm text-gray-600">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-sm text-gray-600">{getProgress()}% Complete</span>
      </div>
      <div className="flex items-center gap-2">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="relative flex items-center justify-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-medium text-sm ${
                  i + 1 <= currentStep
                    ? "bg-[#1e293b] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {i + 1 < currentStep ? <Check size={16} /> : i + 1}
              </div>
            </div>
            {i < totalSteps - 1 && (
              <div
                className={`flex-1 h-1 mx-1 ${
                  i + 1 < currentStep ? "bg-[#1e293b]" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Placeholder for other steps
const PlaceholderStep = ({ stepNumber }) => {
  const { prevStep, nextStep, currentStep, totalSteps } = useFormContext();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Step {stepNumber}
        </h2>
        <p className="text-gray-600">
          Content for step {stepNumber} goes here.
        </p>
      </div>

      <div className="flex gap-4 mt-8">
        <button
          type="button"
          onClick={prevStep}
          className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft size={20} />
          Previous
        </button>
        {currentStep < totalSteps && (
          <button
            type="button"
            onClick={nextStep}
            className="flex-1 bg-[#1e293b] text-white py-3 rounded-lg font-medium hover:bg-[#334155] transition-colors"
          >
            Continue →
          </button>
        )}
      </div>
    </div>
  );
};

// Main Form Component
const LearningPathwayForm = () => {
  //   const { currentStep } = useFormContext();
  const { currentStep, updateFormData, nextStep, prevStep } = useFormContext();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BuildProjectBasicInfo
            nextStep={nextStep}
            updateFormData={updateFormData}
          />
        );
      case 2:
        return (
          <BuildProjectChildsInterest
            nextStep={nextStep}
            prevStep={prevStep}
            updateFormData={updateFormData}
          />
        );
      case 3:
        return (
          <BuildProjectEducationalContext
            nextStep={nextStep}
            prevStep={prevStep}
            updateFormData={updateFormData}
          />
        );
      case 4:
        return (
          <BuildProjectEducationalChallenges
            nextStep={nextStep}
            prevStep={prevStep}
            updateFormData={updateFormData}
          />
        );
      case 5:
        return (
          <BuildProjectDesireOutcomes
            nextStep={nextStep}
            prevStep={prevStep}
            updateFormData={updateFormData}
          />
        );
      case 6:
        return (
          <BuildProjectTopicExplorartion
            nextStep={nextStep}
            prevStep={prevStep}
            updateFormData={updateFormData}
          />
        );
      case 7:
      case 8:
        return <PlaceholderStep stepNumber={currentStep} />;
      default:
        return <BasicInformation />;
    }
  };

  return (
    <div className="bg-white py-14">
      <Container className="">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Career Path & Project
          </h1>
          <p className="text-gray-600">
            Create a customised learning pathway for your child
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          <ProgressBar />
          {renderStep()}
        </div>
      </Container>
    </div>
  );
};

// App Component
const BuildYourIProjectStepManage = () => {
  const methods = useForm();
  return (
    <FormProvider {...methods}>
      <LearningPathwayForm />
    </FormProvider>
  );
};

export default BuildYourIProjectStepManage;
