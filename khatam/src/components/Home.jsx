import React, { useContext } from "react";
import { Mystore } from "../Mycontext";

const Home = () => {
  let { setIslogin, islogin, index } = useContext(Mystore);
  console.log(index);

  const logoutFn = () => {
    setIslogin(false);
    localStorage.setItem("islogin", false);
  };
  return (
    <div className="h-[95%] w-full bg-gray-400 rounded py-6 px-6">
      <div className="flex items-center justify-between border-b pb-2">
        <div></div>
        <h1 className="self-center text-3xl font-semibold">
          Welcome{" "}
          <span className="underline font-bold text-green-700 cursor-pointer capitalize">
            {index.name}
          </span>
        </h1>
        <button
          onClick={logoutFn}
          className="cursor-pointer text-xl font-medium text-red-700 tracking-tighter active:underline active:scale-97 mr-10 ml-[-30px] outline-0"
        >
          log-out
        </button>
      </div>
      <div className="h-full w-full flex flex-col items-center justify-center">
        <div className="w-[20%] border rounded-lg bg-white/40 py-7 flex flex-col items-center justify-center gap-4">
          <img
            className="h-30 w-[60%] object-cover rounded-lg border"
            src="https://i.pinimg.com/736x/85/a6/99/85a69912405712de7ecd3762c2d860ac.jpg"
            alt=""
          />

          <div className="flex flex-col gap-2 p-1 self-start ml-5">
            <h1 className="text-md font-semibold">
              Name: <span className="text-yellow-700">{index.name}</span>
            </h1>
            <h1 className="text-md font-semibold">
              Email:{" "}
              <span className="text-yellow-700">{index.name}2102@gmail.com</span>
            </h1>
            <h1 className="text-md font-semibold">
              Mobile: <span className="text-yellow-700">856***4562</span>
            </h1>
            <h1 className="text-md font-semibold">
              Designation: <span className="text-yellow-700">student</span>
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
