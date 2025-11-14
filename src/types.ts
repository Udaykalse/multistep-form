import { z } from 'zod';

export const personalInfoSchema = z.object({
    firstName: z.string().min(3, "First Name is Required"),
    lastName: z.string().min(3, "Last Name is Required"),
    email: z.string().email("Email is Required"),
    phone: z
        .string()
        .trim()
        .regex(/^[0-9]{10}$/, "Phone number must be 10 digits"),

});

export const professionalInfoSchema = z.object({
    company: z.string().min(3, "Company Name is Required"),
    position: z.string().min(3, "Position is Required"),
    experience: z.enum(["0-2", "3-5", "6-10", "10+"]),
    industry: z.string().min(3, "Industry is Required"),

})

export const billingInfoSchema = z.object({
    cardNumber: z.string().min(16, "Card Number must be 16 Digit").max(16, "Card Number must be 16 Digit"),
    cardHolder: z.string().min(3, "Card Holder Name is Required"),
    expiryDate: z.string().min(4, "Expiry Date is Required"),
    cvv: z.string().min(3, "Invalid CVV").max(4),


});


export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type ProfessionalInfo = z.infer<typeof professionalInfoSchema>;
export type BillingInfo = z.infer<typeof billingInfoSchema>;




export type stepFormData = PersonalInfo | ProfessionalInfo | BillingInfo;

export type AllFormFields = PersonalInfo & ProfessionalInfo & BillingInfo;


export interface Step {
    label: ReactNode;
    id: string;
    name: string;
    icon: React.ComponentType<{ className?: string }>;
}