export const FirstStep = ({ handleOnChange, back }) => {
  return (
    <div className="bg-white shadow-md rounded-lg w-[500px] h-[400px] flex flex-col gap-5 items-center pt-7 mt-10">
      <div className="flex gap-4">
        <div className="flex flex-col w-50%">
          <p className="text-gray-600 font-bold text-[14px]">Нэр</p>
          <input
            name="firstName"
            onChange={handleOnChange}
            className="w-[200px] text-black p-[10px] border-gray-300 border-solid border-2 rounded-lg"
            type="text"
          ></input>
        </div>
        <div className="flex flex-col w-50%">
          <p className="text-gray-600 font-bold text-[14px]">Овог</p>
          <input
            name="lastName"
            onChange={handleOnChange}
            className="w-[200px] text-black p-[10px] border-gray-300 border-solid border-2 rounded-lg"
            type="text"
          ></input>
        </div>
      </div>

      <div className="flex flex-col">
        <p className="text-gray-600 font-bold text-[14px]">Имэйл</p>
        <input
          name="email"
          onChange={handleOnChange}
          className="w-[420px] text-black p-[10px] border-gray-300 border-solid border-2 rounded-lg"
          type="text"
        ></input>
      </div>

      <div className="flex flex-col">
        <p className="text-gray-600 font-bold text-[14px]">Утас</p>
        <input
          name="phoneNumber"
          onChange={handleOnChange}
          className="w-[420px] text-black p-[10px] border-gray-300 border-solid border-2 rounded-lg"
          type="text"
        ></input>
      </div>
      <div className="flex justify-end pr-10 w-full">
        <button type="submit" className="bg-[#3a9966] p-[10px] rounded-lg">
          Дараах ➞
        </button>
      </div>
    </div>
  );
};
