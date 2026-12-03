"use client";
import { useEffect, useState } from "react";
import { FirstStep } from "./FirstStep";
import { SecondStep } from "./SecondStep";
import { ThirdStep } from "./ThirdStep";
import { LastPage } from "./LastPage";

const validate = (step, personalInfo) => {
  const errors = {};
  if (step === 1) {
    if (!personalInfo.firstName.trim()) errors.firstName = "Нэрээ бичээрэй";
    if (!personalInfo.lastName.trim()) errors.lastName = "Овгоо бичээрэй";
    if (!personalInfo.email.includes("@")) errors.email = "мэйлээ бичээрэй";

    if (personalInfo.phoneNumber.length !== 8)
      errors.phoneNumber = "Утасны дугаар 8 оронтой шүү";
  }
  if (step === 2) {
    const age = Number(personalInfo.age);
    if (age < 10 || age > 60) errors.age = "Нас 10-60 хооронд";
    if (!personalInfo.goal) errors.goal = "Зорилгоо сонгоорой";
    if (!personalInfo.city.trim()) errors.city = "Хотоо бичээрэй";
  }
  return errors;
};
export default function Register() {
  const INITIAL_FORM = {
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    city: "",
    age: "",
    goal: "",
  };
  const [personalInfo, setPersonalInfo] = useState(INITIAL_FORM);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  const handleOnChange = (event) => {
    const { value, name } = event.target;
    const newInfo = {
      ...personalInfo,
      [name]: value,
    };
    setPersonalInfo(newInfo);
  };
  const back = () => {
    setStep((prev) => prev - 1);
  };
  const flick = () => {
    setStep((prev) => prev - 3);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newError = validate(step, personalInfo);
    setErrors(newError);
    if (Object.keys(newError).length > 0) return;
    setStep((prev) => prev + 1);
  };

  return (
    <div>
      <div className="bg-[#f1f5f9] w-full h-[100vw]">
        <h1 className="text-black text-[30px] font-black pt-10">
          🌲 Pinecone-д бүртгүүлэх
        </h1>
        <p className="text-gray-500">3 алхам · 2 минут</p>
        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <FirstStep
              handleOnChange={handleOnChange}
              submit={handleSubmit}
              errors={errors}
            />
          )}
          {step === 2 && (
            <SecondStep
              handleOnChange={handleOnChange}
              back={back}
              personalInfo={personalInfo}
              errors={errors}
            />
          )}
          {step === 3 && (
            <ThirdStep
              handleOnChange={handleOnChange}
              info={personalInfo}
              back={back}
            />
          )}
          {step === 4 && (
            <LastPage
              handleOnChange={handleOnChange}
              back={back}
              flick={flick}
            />
          )}
        </form>
      </div>
    </div>
  );
}
