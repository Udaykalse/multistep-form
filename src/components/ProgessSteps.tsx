import type { Step } from "@/types";
import React from "react";

function ProgressSteps({
  currentStep,
  steps,
}: {
  currentStep: number;
  steps: Step[];
}) {
  return (
    <div className="flex items-center justify-between w-full">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;

        return (
          <div key={index} className="flex flex-col items-center flex-1">
            {index !== 0 && (
              <div
                className={`h-1 w-full ${
                  isCompleted ? "bg-primary" : "bg-muted"
                }`}
              />
            )}

            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full border-2 
                transition-all duration-300
                ${
                  isCompleted
                    ? "bg-primary text-white border-primary"
                    : isActive
                    ? "border-primary text-primary"
                    : "border-muted text-muted-foreground"
                }
            `}
            >
              {isCompleted ? "✓" : index + 1}
            </div>

            {index !== steps.length - 1 && (
              <div
                className={`h-1 w-full ${
                  isCompleted ? "bg-primary" : "bg-muted"
                }`}
              />
            )}

            <span
              className={`mt-2 text-sm ${
                isActive
                  ? "font-semibold text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default ProgressSteps;
