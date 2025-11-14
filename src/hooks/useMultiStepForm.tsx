import { billingInfoSchema, personalInfoSchema, professionalInfoSchema, type stepFormData, type Step } from "@/types";
import { Briefcase, CreditCardIcon, User } from "lucide-react";
import { useState } from "react";

const stepSchema = [
    personalInfoSchema,
    professionalInfoSchema,
    billingInfoSchema
]

export const steps: Step[] = [
    {
        id: 'personal', name: 'Personal Info', icon: User,
        label: undefined
    },
    {
        id: "professional", name: "Professional Info", icon: Briefcase,
        label: undefined
    },
    {
        id: "billing", name: "Billing Info", icon: CreditCardIcon,
        label: undefined
    }
]

export function useMultiStepForm() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<Partial<stepFormData>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const isFirstStep = currentStep === 0;
    const isLastStep = currentStep === steps.length - 1;


    const getCurrentStepSchema = () => stepSchema[currentStep];

    const goToNextStep = () => {
        if (!isLastStep) setCurrentStep((prev) => prev + 1);
    }
    const goToPreviousStep = () => {
        if (!isFirstStep) setCurrentStep((prev) => prev - 1);
    }

    const updateFormData = (newData: Partial<stepFormData>) => {
        setFormData((prev) => ({ ...prev, ...newData }));
    };

    const submitForm = (data: stepFormData) => {
        console.log("FInal Submitted data", data);
        setIsSubmitted(true);
    };


    const resetForm = () => {
        setFormData({});
        setCurrentStep(0);
        setIsSubmitted(false);
    }

    return {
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


    }
};