import React, { useContext } from "react";
import { Mystore } from "../Mycontext";
import { useForm } from "react-hook-form";

const Signup = () => {
  let { toggle, settoggle, setdata, data } = useContext(Mystore);
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onsubmit = (d) => {
    let newdata = [...data, d];
    setdata(newdata);
    localStorage.setItem("users", JSON.stringify(newdata));
    reset();
    settoggle(true);
  };
  return (
    <div className="w-[25%] border px-3 py-5 flex flex-col gap-4 rounded-lg bg-gray-300">
      <h1 className="self-center font-bold text-lg">Register</h1>
      <form onSubmit={handleSubmit(onsubmit)} className="flex flex-col gap-4">
        <input
          {...register("name", { required: true })}
          className="bg-white p-2 rounded-md"
          type="text"
          placeholder="name"
        />
        {errors.name?.type && (
          <h1 className="text-black text-sm text-red-600 mt-[-15px]">
            *enter name
          </h1>
        )}
        <input
          {...register("username", { required: true })}
          className="bg-white p-2 rounded-md"
          type="text"
          placeholder="username"
        />
        {errors.username?.type && (
          <h1 className="text-black text-sm text-red-600 mt-[-15px]">
            *enter username
          </h1>
        )}

        <input
          {...register("password", { required: true })}
          className="bg-white p-2 rounded-md"
          type="password"
          placeholder="password"
        />
        {errors.password?.type && (
          <h1 className="text-black text-sm text-red-600 mt-[-15px]">
            *enter password
          </h1>
        )}
        <button className="bg-green-500 py-2 rounded text-xl">sign-up</button>
      </form>
      <h1 className="self-center capitalize">
        already have an account,
        <span
          onClick={() => {
            settoggle(true);
          }}
          className="text-red-500 cursor-pointer"
        >
          Login here
        </span>
      </h1>
    </div>
  );
};

export default Signup;
