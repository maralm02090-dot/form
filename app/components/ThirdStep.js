export const ThirdStep = ({ back, info }) => {
  return (
    <div className="bg-white shadow-md rounded-lg w-[500px] h-[400px] flex flex-col gap-5 items-center pt-7 mt-10">
      <div className="w-[400px] h-[120px] border-gray-300 border-solid border-2 rounded-lg p-[15px]">
        <h1 className="text-black font-bold">
          {info.firstName} {info.lastName}
        </h1>
        <p className="text-gray-500">
          📧 {info.email} · 📞 {info.phoneNumber}
        </p>
        <button className="text-[#3a9966] pt-4">Засах</button>
      </div>
      <div className="w-[400px] h-[120px] border-gray-300 border-solid border-2 rounded-lg p-[15px]">
        <h1 className="text-black font-bold">{info.goal}</h1>
        <p className="text-gray-500">
          🎂 {info.age} · 📍 {info.city}
        </p>
        <button className="text-[#3a9966] pt-4">Засах</button>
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
