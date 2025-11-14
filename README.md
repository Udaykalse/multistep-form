# 🧩 React Multi-Step Form Wizard  
A modern, fully validated multi-step form built with **React**, **React Hook Form**, **Zod**, and **Shadcn UI**.  
Includes step-wise validation, progress indicators, reusable form components, and a clean scalable architecture.

---

## 🚀 Features

- 🔄 **Multi-step form flow** (Next/Previous navigation)
- 📏 **Step-specific Zod validation**
- 🎯 **React Hook Form** for optimized form handling
- 🎨 **Shadcn UI + TailwindCSS** for clean UI components
- 📍 **Progress Stepper** with active & completed states
- 🔌 **Reusable FormField components**
- 💾 **Form data persistence** across steps
- 🧱 **Modular architecture** (easy to add new steps)
- 🧪 Clean & type-safe code with **TypeScript**

---

## 🖼️ Screenshots

> Replace these with actual images after running your project.

| Step 1 | Step 2 | Step 3 |
|--------|--------|--------|
| ![Step 1](./screenshots/step1.png) | ![Step 2](./screenshots/step2.png) | ![Step 3](./screenshots/step3.png) |

---

## 📁 Project Structure

src/
│── components/
│ ├── steps/
│ │ ├── PersonalInfoStep.tsx
│ │ ├── ProfessionalInfoStep.tsx
│ │ └── BillingInfoStep.tsx
│ ├── ProgessSteps.tsx
│ ├── formField.tsx
│ └── ui/
│
│── hooks/
│ └── useMultiStepForm.ts
│
│── schemas/
│ └── formSchema.ts
│
│── types/
│ └── index.ts
│
│── App.tsx
│── main.tsx

yaml
Copy code

---

## 🛠️ Tech Stack

- **React 18**
- **TypeScript**
- **React Hook Form**
- **Zod** (validation)
- **Shadcn UI**
- **TailwindCSS**
- **Vite**

---

## 📦 Installation

```bash
git clone https://github.com/your-username/react-multistep-form-wizard
cd react-multistep-form-wizard
npm install
npm run dev
🧠 How It Works
1️⃣ Multi-step logic
All step navigation logic is handled through a custom hook:

ts
Copy code
const {
  currentStep,
  steps,
  goToNextStep,
  goToPreviousStep,
  updateFormData,
  getCurrentStepSchema
} = useMultiStepForm();
2️⃣ Step-based validation
Each step has its own Zod schema, dynamically injected:

ts
Copy code
resolver: zodResolver(getCurrentStepSchema()),
3️⃣ Reusable Form Fields
Every input uses a shared FormField wrapper for consistency:

tsx
Copy code
<FormField
  id="firstName"
  label="First Name"
  register={register}
  errors={errors}
/>
4️⃣ Progress Step Component
Shows active & completed steps with animations:

tsx
Copy code
<ProgressSteps currentStep={currentStep} steps={steps} />
🧰 Environment Variables (Optional)
If you use API submission, create:

bash
Copy code
.env
VITE_API_URL=https://api.example.com/submit
🧪 Running Tests (Optional)
bash
Copy code
npm run test
🤝 Contributing
Contributions are welcome!

Fork the repo

Create a feature branch

Make your changes

Create a Pull Request

📜 License
This project is licensed under the MIT License.

⭐ Support This Project
If you find this project useful:

⭐ Star the repository
🔁 Share it with others

👨‍💻 Author
Uday Kalse
Frontend Developer – React.js | JavaScript | UI