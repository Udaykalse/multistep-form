import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { stepFormData } from "@/types";
import { useMultiStepForm } from "@/hooks/useMultiStepForm";
import ProgressSteps from "./ProgessSteps";
import { useEffect } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import {
  BillingInfoStep,
  PersonalInfoStep,
  ProfessionalInfoStep,
} from "./steps";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MultiStepForm = () => {
  const {
    currentStep,
    formData,
    isFirstStep,
    isLastStep,
    isSubmitted,
    steps,
    goToNextStep,
    goToPreviousStep,
    updateFormData,
    submitForm,
    resetForm,
    getCurrentStepSchema,
  } = useMultiStepForm();

  // Initialize form with dynamic Zod schema
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
    trigger,
  } = useForm<stepFormData>({
    resolver: zodResolver(getCurrentStepSchema()),
    mode: "onChange",
    defaultValues: formData,
  });

  // Update form values whenever step changes
  useEffect(() => {
    reset(formData);
  }, [currentStep]);

  // Next button handler
  const onNext = async (data: stepFormData) => {
    const valid = await trigger(); // validate current step only
    if (!valid) return;

    updateFormData(data);

    if (isLastStep) {
      submitForm();
      return;
    }

    goToNextStep();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <ProgressSteps currentStep={currentStep} steps={steps} />
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Render step components */}
          {currentStep === 0 && (
            <PersonalInfoStep register={register} errors={errors} />
          )}

          {currentStep === 1 && (
            <ProfessionalInfoStep
              register={register}
              errors={errors}
              setValue={setValue}
            />
          )}

          {currentStep === 2 && (
            <BillingInfoStep register={register} errors={errors} />
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={goToPreviousStep}
              disabled={isFirstStep}
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>

            <Button type="button" onClick={handleSubmit(onNext)}>
              {isLastStep ? "Submit" : "Next"}
              {!isLastStep && <ChevronRight className="w-4 h-4 ml-1" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MultiStepForm;
