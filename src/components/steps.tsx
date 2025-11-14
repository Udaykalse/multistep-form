import React, { useState } from "react";
import { CardTitle } from "./ui/card";
import FormField from "./formField";
import type { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import type { stepFormData } from "@/types";

interface StepProps {
  register: ReturnType<typeof useForm<stepFormData>>["register"];
  errors: Record<string, { message?: string }>;
  setValue?: ReturnType<typeof useForm<stepFormData>>["setValue"];
}

const PersonalInfoStep = ({ register, errors }: StepProps) => {
  return (
    <div className="space-y-4">
      <CardTitle className="text-xl">Personal Information</CardTitle>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="firstName"
          label="First Name"
          register={register}
          errors={errors}
        />
        <FormField
          id="lastName"
          label="Last Name"
          register={register}
          errors={errors}
        />
      </div>

      <FormField
        id="email"
        label="Email Address"
        register={register}
        errors={errors}
        type="email"
      />
      <FormField
        id="phone"
        label="Phone Number"
        register={register}
        errors={errors}
        type="number"
      />
    </div>
  );
};

const ProfessionalInfoStep = ({ register, errors, setValue }: StepProps) => {
  const [experience, setExperience] = useState("");

  return (
    <div className="space-y-4">
      <CardTitle className="text-xl">Professional Details</CardTitle>

      <FormField id="company" label="Company" register={register} errors={errors} />
      <FormField id="position" label="Position" register={register} errors={errors} />

      <div className="space-y-2">
        <Label htmlFor="experience">Years of Experience</Label>

        <Select
          value={experience}
          onValueChange={(value) => {
            setExperience(value);
            setValue?.("experience", value, { shouldValidate: true });
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select experience" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="0-2">0–2 years</SelectItem>
            <SelectItem value="3-5">3–5 years</SelectItem>
            <SelectItem value="6-10">6–10 years</SelectItem>
            <SelectItem value="10+">10+ years</SelectItem>
          </SelectContent>
        </Select>

        {errors.experience && (
          <p className="text-sm text-destructive">{errors.experience.message}</p>
        )}
      </div>

      <FormField id="industry" label="Industry" register={register} errors={errors} />
    </div>
  );
};

const BillingInfoStep = ({ register, errors }: StepProps) => {
  return (
    <div className="space-y-4">
      <CardTitle className="text-xl">Billing Information</CardTitle>

      <FormField id="address" label="Address" register={register} errors={errors} />
      <FormField id="city" label="City" register={register} errors={errors} />
      <FormField id="zip" label="ZIP Code" register={register} errors={errors} />
    </div>
  );
};

export { PersonalInfoStep, ProfessionalInfoStep, BillingInfoStep };
