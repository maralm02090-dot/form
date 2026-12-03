import Link from "next/link";
import { useState } from "react";

export const SecondStep = ({ handleOnChange, errors, back }) => {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <div className="bg-white shadow-md rounded-lg w-[500px] h-[450px] flex flex-col gap-5 items-center pt-7 mt-10">
      <div className="flex gap-4">
        <div className="flex flex-col w-50%">
          <p className="text-gray-600 font-bold text-[14px]">Нас</p>
          <input
            name="age"
            onChange={handleOnChange}
            className="w-[200px] text-black p-[10px] border-gray-300 border-solid border-2 rounded-lg"
            type="text"
          ></input>
          {errors.age && (
            <p className="text-red-500 text-[13px]">{errors.age}</p>
          )}
        </div>
        <div className="flex flex-col w-50%">
          <p className="text-gray-600 font-bold text-[14px]">Хот</p>
          <input
            name="city"
            onChange={handleOnChange}
            className="w-[200px] text-black p-[10px] border-gray-300 border-solid border-2 rounded-lg"
            type="text"
          ></input>
          {errors.city && (
            <p className="text-red-500 text-[13px]">{errors.city}</p>
          )}
        </div>
      </div>
      <div className="flex flex-col w-50% gap-4">
        <p className="text-gray-600 font-bold text-[14px] ">Зорилго</p>

        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-3 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-emerald-500">
            <input
              type="radio"
              name="goal"
              value="Программист болох"
              onChange={handleOnChange}
              className="accent-emerald-500"
            />
            <span className="text-sm text-slate-700">💼 Программист болох</span>
          </label>

          <label className="flex items-center gap-3 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-emerald-500">
            <input
              type="radio"
              name="goal"
              value="Өөрийн бизнес эхлүүлэх"
              onChange={handleOnChange}
              className="accent-emerald-500"
            />
            <span className="text-sm text-slate-700">
              🚀 Өөрийн бизнес эхлүүлэх
            </span>
          </label>

          <label className="flex items-center gap-3 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-emerald-500">
            <input
              type="radio"
              name="goal"
              value="Сонирхлоороо"
              onChange={handleOnChange}
              className="accent-emerald-500"
            />
            <span className="text-sm text-slate-700">🎮 Сонирхлоороо</span>
          </label>
        </div>
      </div>
      <div className="w-full flex justify-between pl-5 pr-5">
        <button onClick={back} className="text-gray-600">
          ← Буцах
        </button>
        <button type="submit" className="bg-[#3a9966] p-[10px] rounded-lg">
          Дараах ➞
        </button>
      </div>
    </div>
  );
};
