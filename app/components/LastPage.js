import Link from "next/link";

export const LastPage = ({ flick }) => {
  return (
    <div className="bg-white shadow-md justify-center rounded-lg w-[500px] h-[400px] flex flex-col gap-5 items-center pt-7 mt-10">
      <h1 className="text-[90px]">🎉</h1>
      <p className="text-black font-bold text-[25px]">Бярлалаа, </p>
      <button
        onClick={flick}
        className="border-gray-300 font-bold text-black border-solid border-2 rounded-lg p-[15px]"
      >
        Дахин бөглөх
      </button>
    </div>
  );
};
