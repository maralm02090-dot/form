"use client";
import { useState } from "react";
import { FirstStep } from "./FirstStep";
import { SecondStep } from "./SecondStep";
import { ThirdStep } from "./ThirdStep";
import { LastPage } from "./LastPage";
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
  const handleOnChange = (event) => {
    const { value, name } = event.target;
    const newInfo = {
      ...personalInfo,
      [name]: value,
    };
    setPersonalInfo(newInfo);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    setStep((prev) => prev + 1);
  };
  const back = () => {
    setStep((prev) => prev - 1);
  };
  const flick = () => {
    setStep((prev) => prev - 3);
  };
  return (
    <div>
      <div className="bg-[#f1f5f9] w-full h-[100vw]">
        <h1 className="text-black text-[30px] font-black pt-10">
          🌲 Pinecone-д бүртгүүлэх
        </h1>
        <p className="text-gray-500">3 алхам · 2 минут</p>
        <form onSubmit={handleSubmit}>
          {step === 1 && <FirstStep handleOnChange={handleOnChange} />}
          {step === 2 && (
            <SecondStep
              handleOnChange={handleOnChange}
              back={back}
              personalInfo={personalInfo}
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
          <div className="flex justify-end pr-10 w-full"></div>
        </form>
      </div>
    </div>
  );
}
